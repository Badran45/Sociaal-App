import React, { useContext, useState } from "react";
import { useForm } from "react-hook-form";
import { AiFillEye, AiFillEyeInvisible } from "react-icons/ai";
import * as zod from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import toast from "react-hot-toast";
import { Circles } from "react-loader-spinner";
import { Link, useNavigate } from "react-router-dom";
import { authContext } from "../../Context/AuthContextProvider";

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const { insertToken } = useContext(authContext);
  //  console.log(insertToken);

  const schema = zod.object({
    email: zod.email("Invaild email"),
    password: zod
      .string()
      .regex(
        /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/,
        "enter valid password "
      ),
  });

  const {
    register,
    handleSubmit,
    formState: { errors, touchedFields },
    watch,
  } = useForm({
    mode: "all",
    resolver: zodResolver(schema),
    email: "",
    password: "",
  });

  async function signin(values) {
    setIsLoading(true);
    try {
      const { data } = await axios.post(
        "https://linked-posts.routemisr.com/users/signin",
        values
      );
      console.log(data.token);
      toast.success(data.message);
      navigate("/");
      insertToken(data.token);
      localStorage.setItem("token", data.token);
      setIsLoading(false);
    } catch (error) {
      console.log(error);
      toast.error(error.response.data.error);
    }
  }

  return (
    <>
      <h1 className="text-blue-600 text-3xl sm:text-5xl text-center my-4 font-medium">
        Linked Posts
      </h1>

      <section className="w-full sm:w-3/4 md:w-1/2 mx-auto p-5 bg-[#f6f6f6] rounded-2xl">
        <form onSubmit={handleSubmit(signin)} className="my-4">
          <h3 className="text-blue-600 text-xl sm:text-2xl font-medium mb-4 ">
            Login Now
          </h3>

          <input
            type="email"
            placeholder="Type your email..."
            className="input input-md w-full rounded-md mb-5"
            id="email"
            {...register("email")}
          />
          {errors?.email && (
            <p className="text-[red] mb-4">{errors?.email?.message}</p>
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

            {errors?.password && touchedFields && (
              <p className="text-[red]   mt-4">{errors?.password?.message}</p>
            )}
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
          <button className="btn btn-primary block mt-8">
            {isLoading ? (
              <Circles
                height="30"
                width="20"
                color="#4fa94d"
                ariaLabel="circles-loading"
                wrapperStyle={{}}
                wrapperClass=""
                visible={true}
              />
            ) : (
              "SignIn "
            )}
          </button>
          <h4 className="mt-5 font-medium text-gray-700">
            Not registered ?
            <Link to="/register" className="text-blue-500">
              {" "}
              Create account
            </Link>
          </h4>
        </form>
      </section>
    </>
  );
};

export default Login;
