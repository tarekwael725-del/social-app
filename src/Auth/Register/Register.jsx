import { Input, Button } from '@heroui/react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import z from 'zod';
import { useState } from 'react';
import { FaEye, FaEyeSlash, FaSpinner } from 'react-icons/fa';
import axios from 'axios';
import Swal from 'sweetalert2';
import { Link, useNavigate } from 'react-router-dom';
import ErrorMessage from "../../Components/Errormessage/Errormessage";

export default function Register() {
  const [Isloading, setIsloading] = useState(false);
  const navigate=useNavigate()
  const [Showpassword, setShowpassword] = useState(false);

  const schema = z
    .object({
      name: z
        .string()
        .min(3, "name must be at least 3 characters")
        .max(15, "name must be at most 15 characters"),

      username: z
        .string()
        .min(3, "username must be at least 3 characters")
        .max(30, "username must be at most 30 characters")
        .regex(
          /^[a-z0-9_]+$/,
          "Username can only contain lowercase letters, numbers and underscore"
        ),

      email: z.string().email("valid email"),

      dateOfBirth: z
        .string()
        .regex(/^\d{4}-\d{2}-\d{2}$/, "Invalid date format")
        .refine((date) => {
          const userdate = new Date(date);
          const now = new Date();
          now.setHours(0, 0, 0, 0);
          return userdate < now;
        }, "Can't enter future date"),

      gender: z.enum(
        ["male", "female"],
        "Gender must be one of male or female"
      ),

      password: z
        .string()
        .regex(
          /^(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9])(?=.*[#?!@$%^&*-]).{8,}$/,
          "Password must contain uppercase, lowercase, number and special character"
        ),

      rePassword: z.string().min(1, "Please confirm your password"),
    })
    .refine((object) => object.password === object.rePassword, {
      error: "Password and rePassword must be the same",
      path: ["rePassword"],
    });

  const form = useForm({
    defaultValues: {
      name: "",
      username: "",
      email: "",
      dateOfBirth: "",
      gender: "",
      password: "",
      rePassword: "",
    },
    resolver: zodResolver(schema),
    mode: 'all',
  });

 async function handleRegester(values) {
    console.log(values);
    try {
      setIsloading(true)
      const {data}=await axios.post('https://route-posts.routemisr.com/users/signup',values)
      console.log(data);
      Swal.fire({
         title: 'successfully',
         text: data.message,
         icon: 'success',
         confirmButtonText: 'ok'
}).then((result)=>{if(result.isConfirmed){
  setTimeout(() => {
    navigate('/login')
  }, 2000);
}})
    } catch (error) {
          console.log(error.response?.data);
          Swal.fire({
         title: 'error!',
         text: error.response.data.message,
         icon: 'error',
         confirmButtonText: 'ok'
})
    }
   finally{
    setIsloading(false)
   }
}

  const { register, handleSubmit, watch, formState: { errors } } = form;
  const passwordvalue = watch('password');

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100">
      <form
        onSubmit={handleSubmit(handleRegester)}
        className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg"
      >
        <h1 className="text-3xl font-extrabold text-center mb-8 text-blue-700">
          Register Form
        </h1>

        <div className="flex flex-col gap-4">
          <div>
            <Input {...register('name')} type="text" aria-label="name" className="w-full text-black" placeholder="Enter your name" />
            <ErrorMessage error={errors.name} />
          </div>

          <div>
            <Input {...register('username')} type="text" aria-label="username" className="w-full text-black" placeholder="Enter your username" />
           <ErrorMessage error={errors.username} />
          </div>

          <div>
            <Input {...register('email')} type="email" aria-label="email" className="w-full text-black" placeholder="Enter your email" />
           <ErrorMessage error={errors.email} />
          </div>

          <div>
            <Input {...register('dateOfBirth')} type="date" aria-label="dateOfBirth" className="w-full text-black" />
           <ErrorMessage error={errors.dateOfBirth} />
          </div>

          <div>
            <select
              {...register('gender')}
              defaultValue=""
              className="w-full h-12 px-3 rounded-xl border border-gray-300 text-black"
            >
              <option value="" disabled={true}>Select your gender</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
            </select>
            <ErrorMessage error={errors.gender} />
          </div>

          <div>
            <div className="relative">
              {passwordvalue ? (
                <span
                  onClick={() => setShowpassword(!Showpassword)}
                  className="absolute top-1/2 right-3 -translate-y-1/2 text-black cursor-pointer z-10"
                >
                  {Showpassword ? <FaEye /> : <FaEyeSlash />}
                </span>
              ) : null}

              <Input
                {...register('password')}
                type={Showpassword ? 'text' : 'password'}
                aria-label="password"
                className="w-full text-black"
                placeholder="Enter your password"
              />
            </div>
            <ErrorMessage error={errors.password} />
          </div>

          <div>
            <Input {...register('rePassword')} type="password" aria-label="rePassword" className="w-full text-black" placeholder="Enter your rePassword" />
            <ErrorMessage error={errors.rePassword} />
          </div>

          <div className='text-center' >
            <Button isDisabled={Isloading} type="submit" className="w-full mt-2 bg-blue-600 text-white font-bold rounded-xl h-12" >
            {Isloading ?<FaSpinner /> : "register"}
          </Button>
            <span className='text-black'>Have an account ? <Link to={'/login'} className='text-sky-400'>Login now</Link></span>
          </div>
        </div>
      </form>
    </div>
  );
} 