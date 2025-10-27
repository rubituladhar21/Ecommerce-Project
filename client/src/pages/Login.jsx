import { useState, useContext } from "react";
import { ShopContext } from "../context/ShopContext";
import axios from "axios";
import { toast } from "react-toastify";
import Title from "../components/Title";

function Login() {
  const [currentState, setCurrentState] = useState("SIGN IN");
  const titleValue = currentState.split(" ");
  const [isLoading, setIsLoading] = useState(false);

  const {token,setToken,navigate,backendUrl} = useContext(ShopContext);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  
  const onSubmitHandler = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      if (currentState === "SIGN IN") {
        const res = await axios.post(`${backendUrl}/api/user/login`, {
          email,
          password,
        });
        
        if (res.data.success) {
          setToken(res.data.token);
          localStorage.setItem("token", res.data.token);
          toast.success("Login successful!");
          navigate("/");
        } else {
          toast.error(res.data.message || "Login failed");
        }
      } else {
        const res = await axios.post(`${backendUrl}/api/user/register`, {
          name,
          email,
          password,
        });
        
        if (res.data.success) {
          setToken(res.data.token);
          localStorage.setItem("token", res.data.token);
          toast.success("Registration successful!");
          navigate("/");
        } else {
          toast.error(res.data.message || "Registration failed");
        }
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "An error occurred. Please try again.");
      console.error("Auth error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form
      onSubmit={onSubmitHandler}
      className="flex flex-col items-center w-[90%] sm:max-w-96 m-auto mt-14 gap-4 text-gray-800 "
    >
      <div className="mb-4 text-4xl sm:text-5xl">
        <Title text1={titleValue[0]} text2={titleValue[1]} />
      </div>
      {currentState === "SIGN IN" ? (
        ""
      ) : (
        <input
          onChange={(e) => setName(e.target.value)}
          value={name}
          type="text"
          className="w-full px-3 py-2 border border-gray-800 outline-none"
          placeholder="Name"
          required
        />
      )}
      <input
        onChange={(e) => setEmail(e.target.value)}
        value={email}
        type="email"
        className="w-full px-3 py-2 border border-gray-800 outline-none"
        placeholder="Email"
        required
      />
      <input
        onChange={(e) => setPassword(e.target.value)}
        value={password}
        type="password"
        className="w-full px-3 py-2 border border-gray-800 outline-none"
        placeholder="Password"
        required
        minLength={8}
      />
      <div className="flex justify-between w-full text-sm mt-[-8px]">
        <p className="border-b border-white cursor-pointer hover:border-black ">
          Forgot Your Password?
        </p>
        {currentState === "SIGN IN" ? (
          <p
            onClick={() => setCurrentState("SIGN UP")}
            className="border-b border-white cursor-pointer hover:border-black "
          >
            Don&apos;t have an account? Sign Up.
          </p>
        ) : (
          <p
            onClick={() => setCurrentState("SIGN IN")}
            className="border-b border-white cursor-pointer hover:border-black "
          >
            Already have an account? Sign In.
          </p>
        )}
      </div>
      <button 
        className="w-full py-3 mt-6 font-light text-white bg-black hover:bg-gray-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        disabled={isLoading}
      >
        {isLoading ? "Please wait..." : currentState === "SIGN IN" ? "Sign In" : "Sign Up"}
      </button>
    </form>
  );
}

export default Login;