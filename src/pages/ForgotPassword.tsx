import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { Link, useNavigate } from "react-router-dom";
import type { ForgotPasswordFormData } from "@/types/auth";

import { useForgotPaswordMutation } from "@/features/auth/authApi";
import { useDispatch } from "react-redux";
import { setUserName } from "@/features/auth/authSlice";

const ForgotPassword = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [forgotPasword, { isLoading }] = useForgotPaswordMutation();
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<ForgotPasswordFormData>({
    defaultValues: {
      username: "",
    },
  });

  const onSubmit = async (data: ForgotPasswordFormData) => {
    try {
      const response = await forgotPasword(data).unwrap();

      console.log("response", response);

      if (response.status) {
        dispatch(setUserName(data.username));
        toast.success(`OTP has been sent to your registered email`);
        navigate("/otp");
      }
    } catch (error: any) {
      console.log("server", error);
      toast.error(error.data.error || "Something went wrong!");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen font-[inter] p-3">
      <div className="w-full max-w-[382px] bg-white border rounded-xl shadow-[0_1px_3px_0_rgba(0,0,0,0.1),0_1px_2px_-1px_rgba(0,0,0,0.1)] p-6 space-y-6">
        <div className="space-y-1">
          <h2 className="text-xl sm:text-2xl font-semibold tracking-tight">
            Forgot Password
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground">
            Enter your username to receive password reset instructions
          </p>
        </div>

        <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
          <div className="flex flex-col space-y-2">
            <label
              htmlFor="userName"
              className="text-sm sm:text-base font-medium"
            >
              Username
            </label>
            <Input
              className={errors.username ? "border-red-500" : ""}
              id="userName"
              type="text"
              value={watch("username").toLowerCase()}
              placeholder="Enter your username"
              {...register("username", {
                required: "Username is required",
              })}
            />
            <span className="text-sm text-red-500">
              {errors.username?.message || ""}
            </span>
          </div>

          <Button
            disabled={isLoading}
            type="submit"
            className="w-full cursor-pointer sm:text text-base"
          >
            {isLoading ? "Sending OTP..." : "Send OTP"}
          </Button>
        </form>

        <p className=" text-sm sm:text-base text-center text-muted-foreground">
          Remembered your password?{" "}
          <Link to="/" className="underline hover:text-black">
            Go back to login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default ForgotPassword;
