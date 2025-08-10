import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { useLoginMutation } from "@/features/auth/authApi";
import type { LoginFormData } from "@/types/auth";
import { useDispatch } from "react-redux";
import { setUserName, setToken } from "@/features/auth/authSlice";

const Login = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [login, { isLoading }] = useLoginMutation();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<LoginFormData>({
    defaultValues: {
      username: "",
      password: "",
    },
  });

  const onSubmit = async (data: LoginFormData) => {
    try {
      const response = await login(data).unwrap();

      console.log("response", response);
      if (response.status) {
        dispatch(setToken(response.token || ""));
        dispatch(setUserName(response.data?.username || ""));
        toast.success("Login successful!");
        navigate("/dashboard");
      }
    } catch (error: any) {
      console.log("server", error);
      toast.error(error.data.message || "Something went wrong!");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen font-[inter] p-3">
      <div className="w-full max-w-[382px]  bg-white  border rounded-xl shadow-[0_1px_3px_0_rgba(0,0,0,0.1),0_1px_2px_-1px_rgba(0,0,0,0.1)] p-6 space-y-6 ">
        <div className="space-y-1">
          <h2 className="text-xl sm:text-2xl font-semibold tracking-tight">
            Login to your account
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground">
            Enter your email below to login to your account
          </p>
        </div>

        <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
          <div className="flex flex-col space-y-2">
            <label htmlFor="name" className="text-sm sm:text-base font-medium">
              username
            </label>
            <Input
              className={errors.username ? "border-red-500" : ""}
              id="name"
              type="text"
              value={watch("username").toLowerCase()}
              placeholder="Enter your username"
              {...register("username", { required: "username is required" })}
            />
            <span className="text-sm text-red-500">
              {errors.username?.message || ""}
            </span>
          </div>

          <div className="flex flex-col space-y-2">
            <div className="flex items-center justify-between">
              <label
                htmlFor="password"
                className="text-sm sm:text-base font-medium"
              >
                Password
              </label>
              <span
                onClick={() => navigate("/forgot-password")}
                className="text-xs sm:text-sm text-gray-500  hover:underline hover:text-black"
              >
                Forgot your password?
              </span>
            </div>
            <Input
              className={errors.password ? "border-red-500 " : ""}
              id="password"
              type="password"
              value={watch("password")}
              placeholder="••••••••"
              {...register("password", {
                required: "Password is required",
              })}
            />
            <span className="text-sm text-red-500">
              {errors.password?.message || ""}
            </span>
          </div>

          <Button
            className="w-full cursor-pointer text-base"
            disabled={isLoading}
          >
            {isLoading ? "Loading..." : "Login"}
          </Button>
        </form>

        <Button
          type="button"
          variant="outline"
          className="w-full cursor-pointer mt-[-20px] text-base"
        >
          Login with Google
        </Button>

        <p className="text-sm sm:text-base text-center text-muted-foreground">
          Don’t have an account?{" "}
          <Link to="/register" className="underline hover:text-black">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
