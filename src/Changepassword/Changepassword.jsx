import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import axios from "axios";
import { useMutation } from "@tanstack/react-query";
import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { z } from "zod";
import { FaEye, FaEyeSlash, FaSpinner, FaLock } from "react-icons/fa";
import ErrorMessage from "../Components/Errormessage/Errormessage";
import { Usercontext } from "../Context/Usercontext";

const schema = z.object({
  password: z.string().min(1, "Current password is required"),
  newPassword: z
    .string()
    .regex(
      /^(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9])(?=.*[#?!@$%^&*-]).{8,}$/,
      "Password must be 8+ characters with uppercase, lowercase, number and special character"
    ),
});

const inputClass =
  "w-full px-3 py-2.5 rounded-sm bg-gray-50 border border-gray-300 text-black text-sm outline-none focus:border-gray-400 placeholder:text-gray-500 transition";

export default function Changepassword() {
  const { setUserlogin } = useContext(Usercontext);
  const navigate = useNavigate();
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);

  const { register,handleSubmit,reset,watch,formState: { errors }} = useForm({
    defaultValues: {
      password: "",
      newPassword: "",
    },
    resolver: zodResolver(schema),
    mode: "all",
  });

  const currentValue = watch("password");
  const newValue = watch("newPassword");

  function changepassword(values) {
    return axios.patch(
      "https://route-posts.routemisr.com/users/change-password",
      values,
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("usertoken")}`,
        },
      }
    );
  }

  const { isPending, mutate } = useMutation({
    mutationFn: changepassword,
    onSuccess: () => {
      reset();
      toast.success("Password changed, please log in again");
      localStorage.removeItem("usertoken");
      localStorage.removeItem("userid");
      setUserlogin(null);
      navigate("/login");
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || error.message);
    },
  });

  function handlepassword(values) {
    mutate(values);
  }

  return (
    <div className="min-h-screen bg-white flex justify-center items-center px-4 pt-20 pb-16">
      <div className="w-full max-w-[350px]">
        <form
          onSubmit={handleSubmit(handlepassword)}
          className="bg-white border border-gray-300 px-10 py-8"
        >
          <div className="flex justify-center mb-4">
            <div className="p-0.5 rounded-full bg-linear-to-tr from-yellow-400 via-pink-500 to-purple-600">
              <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center text-2xl text-black">
                <FaLock />
              </div>
            </div>
          </div>

          <h2 className="text-center text-base font-semibold text-black">
            Change password
          </h2>
          <p className="text-center text-sm text-gray-500 mt-1 mb-5">
            Your password must be at least 8 characters and include uppercase,
            lowercase, a number and a special character.
          </p>

          <div className="flex flex-col gap-2">
            <div>
              <div className="relative">
                {currentValue ? (
                  <button
                    type="button"
                    onClick={() => setShowCurrent(!showCurrent)}
                    aria-label="Toggle current password visibility"
                    className="absolute top-1/2 right-3 -translate-y-1/2 text-gray-600"
                  >
                    { showCurrent ? <FaEye /> : <FaEyeSlash /> }
                  </button>
                ) : null}
                <input
                  {...register("password")}
                  type={showCurrent ? "text" : "password"}
                  aria-label="Current password"
                  placeholder="Current password"
                  className={inputClass}
                />
              </div>
              <ErrorMessage error={errors.password} />
            </div>

            <div>
              <div className="relative">
                {newValue ? (
                  <button
                    type="button"
                    onClick={() => setShowNew(!showNew)}
                    aria-label="Toggle new password visibility"
                    className="absolute top-1/2 right-3 -translate-y-1/2 text-gray-600"
                  >
                    {showNew ? <FaEye /> : <FaEyeSlash />}
                  </button>
                ) : null}
                <input
                  {...register("newPassword")}
                  type={showNew ? "text" : "password"}
                  aria-label="New password"
                  placeholder="New password"
                  className={inputClass}
                />
              </div>
              <ErrorMessage error={errors.newPassword} />
            </div>

            <button
              type="submit"
              disabled={isPending}
              className="w-full mt-3 py-1.5 rounded-lg bg-[#0095f6] hover:bg-[#1877f2] text-white text-sm font-semibold transition disabled:opacity-50 flex items-center justify-center h-8"
            >
              {isPending ? (
                <FaSpinner className="animate-spin" />
              ) : (
                "Change password"
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}