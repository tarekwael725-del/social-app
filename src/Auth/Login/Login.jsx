import { Input, Button } from "@heroui/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useContext, useState } from "react";
import { FaEye, FaEyeSlash, FaSpinner } from "react-icons/fa";
import axios from "axios";
import Swal from "sweetalert2";
import { Link, useNavigate } from "react-router-dom";
import ErrorMessage from "../../Components/Errormessage/Errormessage";
import { Usercontext } from "../../Context/Usercontext";

const schema = z.object({
  email: z.string().email("Please enter a valid email"),
  password: z.string().min(1, "Password is required"),
});

export default function Login() {
  const { setUserlogin } = useContext(Usercontext);
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const form = useForm({
    defaultValues: { email: "", password: "" },
    resolver: zodResolver(schema),
    mode: "all",
  });

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = form;

  const passwordValue = watch("password");

  async function handleLogin(values) {
    try {
      setIsLoading(true);
      const { data } = await axios.post(
        "https://route-posts.routemisr.com/users/signin",
        values
      );
      localStorage.setItem("usertoken", data.data.token);
      localStorage.setItem("userid", data.data.user._id);
      setUserlogin(data.data.token);

      await Swal.fire({
        title: "Success",
        text: data.message,
        icon: "success",
        confirmButtonText: "ok",
      });

      navigate("/home");
    } catch (error) {
      Swal.fire({
        title: "Error!",
        text: error.response?.data?.message || error.message,
        icon: "error",
        confirmButtonText: "ok",
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-50 px-4 pt-14 pb-14">
      <div className="w-full max-w-sm flex flex-col gap-3">
        <form
          onSubmit={handleSubmit(handleLogin)}
          className="w-full bg-white border border-gray-300 px-8 py-10 rounded-md"
        >
          <h1 className="text-4xl font-bold text-center mb-8 bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600 bg-clip-text text-transparent">
            social App
          </h1>

          <div className="flex flex-col gap-3">
            <div>
              <Input
                {...register("email")}
                type="email"
                aria-label="Email"
                className="w-full text-black bg-gray-50 border border-gray-300 rounded-md text-sm"
                placeholder="Email"
              />
              <ErrorMessage error={errors.email} />
            </div>

            <div>
              <div className="relative">
                {passwordValue ? (
                  <span
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute top-1/2 right-3 -translate-y-1/2 text-gray-600 cursor-pointer z-10"
                  >
                    {showPassword ? <FaEye /> : <FaEyeSlash />}
                  </span>
                ) : null}

                <Input
                  {...register("password")}
                  type={showPassword ? "text" : "password"}
                  aria-label="Password"
                  className="w-full text-black bg-gray-50 border border-gray-300 rounded-md text-sm"
                  placeholder="Password"
                />
              </div>
              <ErrorMessage error={errors.password} />
            </div>

            <Button
              isDisabled={isLoading}
              type="submit"
              className="w-full mt-2 bg-blue-500 hover:bg-blue-600 text-white font-semibold rounded-lg h-9 text-sm"
            >
              {isLoading ? <FaSpinner className="animate-spin" /> : "Log in"}
            </Button>
          </div>
        </form>

        <div className="w-full bg-white border border-gray-300 rounded-md py-5 text-center text-sm text-black">
          Don't have an account?{" "}
          <Link to="/" className="text-blue-500 font-semibold">
            Sign up
          </Link>
        </div>
      </div>
    </div>
  );
}