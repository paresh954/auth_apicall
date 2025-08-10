import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { type RootState } from "../store/store";
import { useForgotPaswordMutation } from "@/features/auth/authApi";

const OtpPage = () => {
  const [otp, setOtp] = useState<string>("");
  const [error, setError] = useState<string>("");
  const [forgotPasword] = useForgotPaswordMutation();
  const { userName } = useSelector((state: RootState) => state.auth);
  const navigate = useNavigate();
  const [otp2, setOtp2] = useState<string>("");

  useEffect(() => {
    if (!userName) {
      setOtp2("Username not found. Please start over.");
      navigate("/forgot-password");
    }
  }, [userName, navigate]);

  useEffect(() => {
    if (otp2) {
      toast.error(otp2);
      setOtp2("");
    }
  }, [otp2]);

  const handleVerify = () => {
    setError("");
    if (!userName) {
      setOtp2("Username not found. Please start over.");
      navigate("/forgot-password");
      return;
    }
    if (otp.length !== 6) {
      setOtp2("Please enter a 6-digit OTP");
      toast.error("Please enter a 6-digit OTP");
      return;
    }
    toast.success("OTP verified successfully!", {
      duration: 2000,
    });
    navigate("/reset-password", {
      state: { otp: otp, username: userName },
    });
  };

  const handleResend = async () => {
    setError("");
    if (!userName) {
      setError("Username not found. Please start over.");
      toast.error("Username not found");
      navigate("/forgot-password");
      return;
    }

    try {
      const response = await forgotPasword({
        username: userName?.toLowerCase() || "",
      }).unwrap();

      console.log("response", response);
      if (response.status) {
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
      <div className="w-full max-w-[382px] bg-white  border rounded-xl shadow-[0_1px_3px_0_rgba(0,0,0,0.1),0_1px_2px_-1px_rgba(0,0,0,0.1)] p-6 space-y-6">
        <div className="space-y-1">
          <h2 className="text-xl sm:text-2xlfont-semibold tracking-tight">
            OTP Verification
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground">
            Enter the 6-digit code sent to your email
          </p>
        </div>
        <div className="space-y-2">
          <div className="flex items-center justify-center ">
            <InputOTP
              maxLength={6}
              value={otp}
              onChange={(val) => {
                setOtp(val);
                setError("");
              }}
              className={`space-x-2 ${error ? "border-red-500" : ""}`}
            >
              <InputOTPGroup className="flex flex-wrap justify-center gap-2 ">
                {[...Array(6)].map((_, index) => (
                  <InputOTPSlot
                    key={index}
                    index={index}
                    className="w-10 sm:w-12 h-10 sm:h-12 text-center text-sm sm:text-base font-medium border border-gray-300 rounded-md shadow-sm transition-all duration-200"
                  />
                ))}
              </InputOTPGroup>
            </InputOTP>
          </div>
          {error && (
            <p className="text-base text-red-500 text-center">{error}</p>
          )}
        </div>
        <Button
          onClick={handleVerify}
          disabled={otp.length !== 6}
          className="w-full cursor-pointer text-sm sm:text-base"
        >
          Verify OTP
        </Button>
        <div className="text-center">
          <p className="text-sm sm:text-base text-muted-foreground">
            Didn't receive the code?{" "}
            <span
              onClick={handleResend}
              className="underline text-gray-500 hover:text-black cursor-pointer"
            >
              Resend OTP
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default OtpPage;
