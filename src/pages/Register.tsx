import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { useForm } from "react-hook-form";
import { type RegisterFormData, type FormData } from "@/types/auth";
import { useRegisterMutation } from "@/features/auth/authApi";

const Register = () => {
  const navigate = useNavigate();
  const [registerUser, { isLoading }] = useRegisterMutation();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<FormData>({
    defaultValues: {
      username: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  const onSubmit = async (data: RegisterFormData) => {
    try {
      const responce = await registerUser({
        username: data.username,
        email: data.email,
        password: data.password,
      }).unwrap();
      console.log("response", responce);

      if (responce.status) {
        toast.success("User registered successfully!");
        navigate("/");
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
            Create an account
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground">
            Fill in the details below to register.
          </p>
        </div>

        <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
          <div className="space-y-2">
            <label htmlFor="name" className="text-sm sm:text-base font-medium">
              Name
            </label>
            <Input
              value={watch("username").toLowerCase()}
              className={errors.username ? "border-red-500" : ""}
              id="name"
              type="text"
              placeholder="Enter your name"
              {...register("username", { required: "Name is required" })}
            />
            <span className="text-sm text-red-500">
              {errors.username?.message || ""}
            </span>
          </div>

          <div className="space-y-2">
            <label htmlFor="email" className="text-sm sm:text-base font-medium">
              Email
            </label>
            <Input
              value={watch("email")}
              className={errors.email ? "border-red-500" : ""}
              id="email"
              type="email"
              placeholder="Enter your email"
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: "Invalid email address",
                },
              })}
            />
            <span className="text-sm text-red-500">
              {errors.email?.message || ""}
            </span>
          </div>

          <div className="space-y-2">
            <label htmlFor="password" className="text-sm sm:text-base font-medium">
              Password
            </label>
            <Input
              className={errors.password ? "border-red-500" : ""}
              id="password"
              value={watch("password")}
              type="password"
              placeholder="Create a password"
              {...register("password", {
                required: "Password is required",
                minLength: {
                  value: 8,
                  message: "Password must be at least 8 characters long",
                },
                pattern: {
                  value:
                    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
                  message:
                    "Password must contain at least one lowercase letter, one uppercase letter, one number, and one special character",
                },
              })}
            />
            <span className="text-sm text-red-500">
              {errors.password?.message || ""}
            </span>
          </div>

          <div className="space-y-2">
            <label htmlFor="confirmPassword" className="text-sm sm:text-base font-medium">
              Confirm Password
            </label>
            <Input
              value={watch("confirmPassword")}
              className={errors.confirmPassword ? "border-red-500" : ""}
              id="confirmPassword"
              type="password"
              placeholder="Re-enter your password"
              {...register("confirmPassword", {
                required: "Confirm Password is required",
                validate: (value) =>
                  value === watch("password") || "Passwords do not match",
              })}
            />
            <span className="text-sm text-red-500">
              {errors.confirmPassword?.message || ""}
            </span>
          </div>

          <Button
            disabled={isLoading}
            type="submit"
            className="w-full cursor-pointer text-base"
          >
            {isLoading ? "Registering..." : "Register"}
          </Button>
        </form>

        <Button variant="outline" className="w-full cursor-pointer text-base">
          Sign up with Google
        </Button>

        <p className="text-base text-center text-muted-foreground">
          Already have an account?{" "}
          <Link to="/" className="underline hover:text-black">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
