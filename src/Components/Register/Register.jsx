import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { AiFillEye, AiFillEyeInvisible } from "react-icons/ai";

import * as zod from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import toast from "react-hot-toast";
import { Circles } from "react-loader-spinner";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const [isLoading, setIsLoading] = useState(false)
  const schema = zod
    .object({
      name: zod
        .string()
        .nonempty("Enter your name")
        .min(3, "name accept at least 3 chars")
        .max(15, "name accept at most 15 char"),
      email: zod.email("Invaild email"),
      password: zod
        .string()
        .regex(
          /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/,
          "enter valid password "
        ),
      rePassword: zod
        .string()
        .regex(
          /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/,
          "enter valid repassword "
        ),

      dateOfBirth: zod.coerce.date().refine(function (value) {
        const CurrentYear = new Date().getFullYear();
        const userYear = value.getFullYear();

        if (CurrentYear - userYear >= 18) {
          return true;
        }
        return false;
      }, "should be adult "),

      gender: zod.enum(["female", "male"]),
    })
    .refine(
      function (value) {
        if (value.password === value.rePassword) {
          return true;
        }
        return false;
      },
      {
        message: " Confirm re password should same Password  ",
        path: ["rePassword"],
      }
    );

     const navigate = useNavigate()
  const [showPassword, setShowPassword] = useState(false);
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, touchedFields },
  } = useForm({
    resolver: zodResolver(schema),
    name: "",
    email: "",
    password: "",
    rePassword: "",
    dateOfBirth: "",
    gender: "",
  });

async  function signUp(values) {
   

  setIsLoading(true)
    try {
       const {data} = await axios.post("https://linked-posts.routemisr.com/users/signup",values)
    console.log(data.message);
    toast.success(data.message)
       navigate("/login")
      //  stop loading  
    setIsLoading(false)
    } catch (error) {
      // stop loading 
        setIsLoading(false)
       console.log(error.response.data.error);
       toast.error(error.response.data.error)
       
    }
    
  }

  return (
    <>
      <h1 className="text-blue-600 text-3xl sm:text-5xl text-center my-4 font-medium">
        Linked Posts
      </h1>

      <section className="w-full sm:w-3/4 md:w-1/2 mx-auto bg-[#f6f6f6] my-5 p-5 rounded-lg shadow-md">
        <h3 className="text-blue-600 text-xl sm:text-2xl font-medium ">
          Register now
        </h3>

        <form onSubmit={handleSubmit(signUp)} className="my-4">
          {/* Name  */}
          <input
            type="text"
            placeholder="Type your Name..."
            className="input input-md w-full rounded-md mb-5"
            id="name"
            {...register("name")}
          />
          {/* Message error  */}
          {errors?.name && (
            <p className="text-[red] mb-3">{errors?.name?.message}</p>
          )}
          {/* Email */}
          <input
            type="email"
            placeholder="Type your email..."
            className="input input-md w-full rounded-md mb-5"
            id="email"
            {...register("email")}
          />
          {/* message error to email */}
          {errors.email && (
            <p className="text-[red] mb-3">{errors?.email?.message}</p>
          )}
          {/* password */}
          <div className="relative w-full mb-5">
            <input
              autoComplete="new-pasword"
              type={showPassword ? "text" : "password"}
              placeholder="Type your password..."
              className="input input-md w-full rounded-md " // pr-10 عشان المساحة للأيقونة
              id="password"
              {...register("password")}
            />

            <span
              className="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer text-gray-500"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? (
                <AiFillEyeInvisible size={20} />
              ) : (
                <AiFillEye size={20} />
              )}
            </span>
          </div>
          {/*  message error to password */}
          {errors?.password && (
            <p className="text-[red] mb-3"> {errors?.password?.message}</p>
          )}

          {/* re password */}
          <input
            autoComplete="new-pasword"
            type="password"
            placeholder="Confirm Password ..."
            className="input input-md w-full rounded-md mb-5"
            id="rePassword"
            {...register("rePassword")}
          />
          {/* re password error message */}
          {errors?.rePassword && (
            <p className="text-[red] mb-3">{errors?.rePassword?.message}</p>
          )}

          {/* date  */}
          <input
            type="date"
            className="input input-md w-full rounded-md mb-5 "
            id="dateOfBirth"
            {...register("dateOfBirth")}
          />
          {errors?.dateOfBirth && (
            <p className="text-[red] mb-3">{errors?.dateOfBirth.message}</p>
          )}

          {/* Gender */}
          <div className="flex gap-5">
            <div className="flex ">
              <input
                type="radio"
                id="male"
                name="gender"
                className="radio radio-primary"
                value="male"
                {...register("gender")}
              />

              <label htmlFor="male" className="ml-2 ">
                Male
              </label>
            </div>

            <div className="flex ">
              <input
                type="radio"
                id="female"
                name="gender"
                className="radio radio-primary"
                value="female"
                {...register("gender")}
              />
              <label htmlFor="female" className="ml-2 block">
                female
              </label>
            </div>
          </div>
          {errors?.gender && (
            <p className="text-[red] mb-3  mt-3">{errors?.gender?.message}</p>
          )}

          {/* Buttoى */}

          <button className="btn btn-primary block mt-8">{isLoading? <Circles
  height="30"
  width="30"
  color="#4fa94d"
  ariaLabel="circles-loading"
  wrapperStyle={{}}
  wrapperClass=""
  visible={true}
  />  : "SignUp"}</button>
        </form>
      </section>
    </>
  );
};

export default Register;
