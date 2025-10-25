// src/components/AuthForm.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const AuthForm = ({ type, onSubmit }) => {
  const [formData, setFormData] = useState({ username: "", password: "" });
  const navigate = useNavigate()
  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-white text-[#2a2a2a]">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-xl shadow-md w-96 space-y-6"
      >
        <div className="flex flex-col">
          <h2 className="text-2xl font-semibold text-center">
            {type === "login" ? "Welcome Back!" : "Create Account"}
          </h2>
          {type === "login" && (
            <p className="text-center text-gray-500">
              Login to your account to continue
            </p>
          )}
        </div>

        <div className="flex flex-col">
          <label>Username</label>
          <input
            name="username"
            type="test"
            value={formData.username}
            onChange={handleChange}
            className="w-full p-3 rounded-md bg-gray-50 border border-gray-300 focus:outline-none"
          />
        </div>
        <div className="flex flex-col">
          <label>Password</label>
          <input
            name="password"
            type="password"
            value={formData.password}
            onChange={handleChange}
            className="w-full p-3 rounded-md bg-gray-50 border border-gray-300 focus:outline-none"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-blue-500 hover:bg-blue-600 text-white p-3 rounded-md font-medium transition"
        >
          {type === "login" ? "Login" : "Sign Up"}
        </button>
        
        <div className="flex gap-2 items-center justify-center">
          <p className="text-center text-sm text-gray-500">
            {type === "login"
              ? "Don't have an account ?"
              : "Already registered?"}
          </p>
          <p className="text-center text-sm text-blue-500 cursor-pointer"
          onClick={type === 'login' ? ()=>navigate('/sign-up') : ()=>navigate('/')}>
            {type === "login"
              ? "Create one"
              : "Login"}
          </p>
        </div>
      </form>
    </div>
  );
};

export default AuthForm;
