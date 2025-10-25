import AuthForm from "../components/AuthForm";
import { useLogin } from "../hooks/useAuth";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();
  const { mutate: login, isPending, isError, error } = useLogin();

  const handleLogin = (data) => {
    login(data, {
      onSuccess: () => {
        navigate("/home"); 
        // example protected route
      },
    });
  };

  return (
    <>
      <AuthForm type="login" onSubmit={handleLogin} />
      {isPending && <p className="text-center text-gray-400">Logging in...</p>}
      {isError && <p className="text-center text-red-500">{error.message}</p>}
    </>
  );
};

export default Login;
