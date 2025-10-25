import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import pool from '../config/db.js'
import dotenv from "dotenv"
dotenv.config()

export const register = async(req, res)=>{
    const {username, password} = req.body
    try {
        const hashed = await bcrypt.hash(password, 10)
        const result = await pool.query(
            "INSERT INTO users (email, password) values ($1, $2) RETURNING id, email",[username, hashed]
            )
        res.status(201).json(result.rows[0])
    } catch (error) {
        console.log(error)
        res.status(500).json({ message: "Error registering user" });
    }

}

export const login = async(req,res)=>{
    const {username, password} = req.body

    try {
        const result = await pool.query(
            "SELECT * FROM users WHERE email = $1",[username]
        )
        console.log(result)
        if(result.rows.length === 0) return res.status(401).json({message:"Invalid Username"})
        const user = result.rows[0]
        const match = await bcrypt.compare(password, user.password)
        if(!match) return res.status(401).json({message:"Invalid Password"})
        const token = jwt.sign({id:user.id}, process.env.JWT_SECRET, {expiresIn: "1d"})
        res.json({token})

    } catch (error) {
        console.log(error)
        return res.status(500).json({message:"Some error occured while loggin in"})
    }
}