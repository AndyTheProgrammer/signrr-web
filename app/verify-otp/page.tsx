"use client";

import type React from "react";

import Link from "next/link";
import { useState, useRef } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { ArrowRight, ArrowLeft } from "lucide-react";
import { useSignUp } from "@clerk/nextjs";

export default function VerifyOTPPage() {
  const searchParams = useSearchParams();
  const { isLoaded, signUp, setActive } = useSignUp();
  const type = searchParams.get("type") || "signup"; // 'signup' or 'login'
  const email = searchParams.get("email") || "";
  const router = useRouter();
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const handleOtpChange = (index: number, value: string) => {
    if (value.length > 1) return; // Prevent multiple characters

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Auto-focus next input
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData("text").slice(0, 6);
    const newOtp = [...otp];

    for (let i = 0; i < pastedData.length && i < 6; i++) {
      if (/^\d$/.test(pastedData[i])) {
        newOtp[i] = pastedData[i];
      }
    }
    setOtp(newOtp);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const otpCode = otp.join("");

    if (otpCode.length !== 6) {
      alert("Please enter all 6 digits");
      return;
    }

    try {
      const result = await signUp?.attemptEmailAddressVerification({
        code: otpCode,
      });

      if (result!.status === "complete") {
        await setActive!({ session: result!.createdSessionId });
        router.push("/dashboard");
      }
    } catch (error) {
      console.error("OTP verification failed:", error);
    }

    // Handle with Clerk OTP verification
    console.log("OTP Code:", otpCode);
    // Your Clerk integration logic here
  };

  const isComplete = otp.every((digit) => digit !== "");

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 flex items-center justify-center p-6 relative">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-gray-200/30 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-gray-300/20 rounded-full blur-3xl"></div>
      </div>

      <div className="w-full max-w-md relative z-10">
        {/* Header */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-3 mb-6 group">
            <div className="w-12 h-12 bg-gradient-to-br from-gray-900 to-black rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-shadow">
              <span className="text-white font-bold text-xl">S</span>
            </div>
            <span className="text-3xl font-bold bg-gradient-to-r from-gray-900 to-black bg-clip-text text-transparent">
              signRR
            </span>
          </Link>

          <Button
            variant="ghost"
            className="absolute top-0 left-0 text-gray-600 hover:text-gray-900"
            asChild
          >
            <Link href={type === "signup" ? "/signup" : "/login"}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Link>
          </Button>
        </div>

        <Card className="border-0 shadow-2xl bg-white/80 backdrop-blur-sm">
          <CardHeader className="space-y-2 text-center pb-6">
            <CardTitle className="text-3xl font-bold text-gray-900">
              <span className="font-serif italic">Verify</span> your email
            </CardTitle>
            <CardDescription className="text-lg text-gray-600">
              We've sent a 6-digit code to
              <br />
              <span className="font-medium text-gray-800">{email}</span>
            </CardDescription>
          </CardHeader>

          <CardContent className="px-8 pb-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* OTP Input */}
              <div className="space-y-4">
                <div className="flex justify-center gap-3">
                  {otp.map((digit, index) => (
                    <Input
                      key={index}
                      ref={(el) => (inputRefs.current[index] = el)}
                      type="text"
                      inputMode="numeric"
                      pattern="[0-9]"
                      maxLength={1}
                      value={digit}
                      onChange={(e) => handleOtpChange(index, e.target.value)}
                      onKeyDown={(e) => handleKeyDown(index, e)}
                      onPaste={handlePaste}
                      className="w-12 h-12 text-center text-xl font-bold border-gray-300 focus:border-gray-900 focus:ring-gray-900"
                      required
                    />
                  ))}
                </div>
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                className="w-full h-12 bg-gradient-to-r from-gray-900 to-black hover:from-gray-800 hover:to-gray-900 shadow-lg text-lg font-medium"
                disabled={!isComplete}
              >
                <span className="font-serif italic">Verify</span> & Continue
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </form>

            {/* Help Text */}
            <div className="mt-6 text-center">
              <p className="text-sm text-gray-500">
                Didn't receive the code? Check your spam folder
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Trust indicator */}
        <div className="text-center mt-6">
          <p className="text-sm text-gray-500">Your security is our priority</p>
        </div>
      </div>
    </div>
  );
}
