import pool from "../config/db.js"

export const createTodo = async(req, res)=>{
    const {title, completed=false} = req.body
    try {
        const result = await pool.query(
            "INSERT INTO todos (user_id, title, completed) VALUES ($1,$2,$3)", [req.user.id, title, completed]
        )
        res.status(201).json(result.rows[0])
    } catch (error) {
        console.log(error)
        res.status(500).json({message:"Error creating Todo"})
    }
}

export const getTodo = async(req,res)=>{
    try {
        const result = await pool.query(
            "SELECT * FROM todos WHERE user_id=$1", [req.user.id]
        )
        res.status(200).json(result.rows)
    } catch (error) {
        res.status(500).json({message:"Error fetching Todos"})
    }
}