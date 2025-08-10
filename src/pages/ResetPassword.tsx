import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { useNavigate, useLocation } from "react-router-dom";
import type { resetPasswordFormData } from "@/types/auth";
import { useResetPasswordMutation } from "@/features/auth/authApi";

const ResetPassword = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [ResetPassword, { isLoading }] = useResetPasswordMutation();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<resetPasswordFormData>({
    defaultValues: {
      newPassword: "",
      confirmPassword: "",
      username: location.state?.username || "",
      otp: location.state?.otp,
    },
  });

  const onSubmit = async (data: resetPasswordFormData) => {
    if (!location.state?.otp) {
      toast.error("OTP not found. Please start over.");
      navigate("/forgot-password");
      return;
    }
    if (!location.state?.username) {
      toast.error("Username not found. Please start over.");
      navigate("/forgot-password");
      return;
    }
    try {
      const response = await ResetPassword({
        newPassword: data.newPassword,
        username: data.username,
        otp: data.otp,
      });

      if (response.data?.status) {
        toast.success("Password has been reset successfully!");
        navigate("/");
      }
    } catch (error: any) {
      console.log("server", error);
      toast.error(error.data.message || "Something went wrong!");
    }
  };

  // useEffect(() => {
  //   if (error) {
  //     toast.error(error);
  //   }
  // }, [error]);

  return (
    <div className="min-h-screen flex items-center justify-center font-[inter] p-3">
      <div className="w-full max-w-[382px] bg-white p-6 border rounded-xl shadow-[0_1px_3px_0_rgba(0,0,0,0.1),0_1px_2px_-1px_rgba(0,0,0,0.1)] space-y-6">
        <div className="space-y-1">
          <h2 className="text-xl sm:text-2xl font-semibold tracking-tight">
            Reset Password
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground">
            Enter a new strong password.
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm sm:text-base font-medium">
              New Password
            </label>
            <Input
              className={errors.newPassword ? "border-red-500" : ""}
              type="password"
              value={watch("newPassword")}
              placeholder="New password"
              {...register("newPassword", {
                required: "Password is required",
                minLength: {
                  value: 8,
                  message: "At least 8 characters",
                },
                pattern: {
                  value:
                    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
                  message:
                    "Password must contain at least one lowercase letter, one uppercase letter, one number, and one special character",
                },
              })}
            />
            <p className="text-base text-red-500">
              {errors.newPassword?.message || ""}
            </p>
          </div>

          <div className="space-y-2">
            <label className="text-sm sm:text-base font-medium">
              Confirm Password
            </label>
            <Input
              className={errors.confirmPassword ? "border-red-500" : ""}
              type="password"
              value={watch("confirmPassword")}
              placeholder="Confirm password"
              {...register("confirmPassword", {
                required: "Please confirm your password",
                validate: (value) =>
                  value === watch("newPassword") || "Passwords do not match",
              })}
            />
            <p className="text-sm text-red-500">
              {errors.confirmPassword?.message || ""}
            </p>
          </div>

          <Button
            disabled={isLoading}
            type="submit"
            className="w-full cursor-pointer text-sm sm:text-base"
          >
            {isLoading ? "Loading..." : "Reset Password"}
          </Button>
        </form>
      </div>
    </div>
  );
};

export default ResetPassword;
