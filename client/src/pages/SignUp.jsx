import AuthForm from "../components/AuthForm";
import { useSignup } from "../hooks/useAuth";
import { useNavigate } from "react-router-dom";

const Signup = () => {
  const navigate = useNavigate();
  const { mutate: signup, isPending, isError, error } = useSignup();

  const handleSignup = (data) => {
    signup(data, {
      onSuccess: () => {
        navigate("/"); // redirect to login after signup
      },
    });
  };

  return (
    <>
      <AuthForm type="signup" onSubmit={handleSignup} />
      {isPending && (
        <p className="text-center text-gray-400">Creating account...</p>
      )}
      {isError && <p className="text-center text-red-500">{error.message}</p>}
    </>
  );
};

export default Signup;
