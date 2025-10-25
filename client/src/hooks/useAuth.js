// src/hooks/useAuth.js
import { useMutation } from "@tanstack/react-query";
import { loginUser, signupUser } from "../api/authAPI.js";

export const useLogin = () =>
  useMutation({
    mutationFn: loginUser,
    onSuccess: (data) => {
      localStorage.setItem("token", data.token);
    },
  });

export const useSignup = () =>
  useMutation({
    mutationFn: signupUser,
  });
