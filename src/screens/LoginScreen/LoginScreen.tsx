import React from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "../../components/ui/button";
import { Card, CardContent } from "../../components/ui/card";
import { Checkbox } from "../../components/ui/checkbox";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { Separator } from "../../components/ui/separator";
import { useAuth } from "../../context/AuthContext";

export const LoginScreen = (): JSX.Element => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = () => {
    login();
    navigate("/dashboard");
  };
  return (
    <div
      className="min-h-screen flex items-center justify-center bg-white"
      data-model-id="5:3069"
    >
      <div className="w-full min-h-screen flex items-center justify-center bg-[linear-gradient(135deg,rgba(239,246,255,1)_0%,rgba(255,255,255,1)_50%,rgba(219,234,254,1)_100%)] p-4 relative">
        {/* Background decorative circles */}
        <div className="absolute top-10 left-10 w-24 h-24 lg:w-32 lg:h-32 bg-blue-200 rounded-full opacity-20" />
        <div className="absolute bottom-32 right-20 w-16 h-16 lg:w-24 lg:h-24 bg-blue-400 rounded-full opacity-10" />
        <div className="absolute bottom-10 left-1/3 w-32 h-32 lg:w-40 lg:h-40 bg-blue-300 rounded-full opacity-15" />

        {/* Main login form container */}
        <div className="w-full max-w-md mx-auto flex flex-col translate-y-[-1rem] animate-fade-in opacity-0">
          <Card className="bg-[#ffffffcc] rounded-2xl border border-solid border-[#ffffff80] shadow-[0px_25px_50px_#dbeafe80]">
            <CardContent className="p-0">
              {/* Logo and title section */}
              <div className="w-full text-center py-8 translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:200ms]">
                <div className="flex justify-center mb-4">
                  <img
                    className="w-20 h-20 lg:w-[110px] lg:h-[95px]"
                    alt="ClientAI Pro Logo"
                    src="https://c.animaapp.com/mfzk4ez1EpTQMT/img/div-7.svg"
                  />
                </div>

                <h1 className="[font-family:'Inter',Helvetica] font-bold text-slate-900 text-2xl lg:text-3xl text-center tracking-[0] leading-tight mb-2">
                  ClientAI Pro
                </h1>

                <p className="[font-family:'Inter',Helvetica] font-medium text-slate-600 text-sm lg:text-base text-center tracking-[0] leading-6">
                  AI-Powered Client Management
                </p>
              </div>

              {/* Form fields section */}
              <div className="px-6 lg:px-10 pb-6 flex flex-col gap-6 lg:gap-7 translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:400ms]">
                {/* Username field */}
                <div className="flex flex-col gap-3">
                  <Label className="[font-family:'Inter',Helvetica] font-normal text-slate-700 text-sm tracking-[0] leading-[normal]">
                    Username
                  </Label>

                  <div className="relative">
                    <Input
                      className="w-full h-14 bg-[#ffffffb2] rounded-xl border-2 border-solid border-slate-200 pl-4 pr-12 [font-family:'Inter',Helvetica] font-normal text-base tracking-[0] leading-6"
                      placeholder="Enter your username"
                      defaultValue=""
                    />

                    <img
                      className="absolute top-4 right-4 w-3.5 h-6 pointer-events-none"
                      alt="User icon"
                      src="https://c.animaapp.com/mfzk4ez1EpTQMT/img/i-8.svg"
                    />
                  </div>
                </div>

                {/* Password field */}
                <div className="flex flex-col gap-3">
                  <Label className="[font-family:'Inter',Helvetica] font-normal text-slate-700 text-sm tracking-[0] leading-[normal]">
                    Password
                  </Label>

                  <div className="relative">
                    <Input
                      type="password"
                      className="w-full h-14 bg-[#ffffffb2] rounded-xl border-2 border-solid border-slate-200 pl-4 pr-12 [font-family:'Inter',Helvetica] font-normal text-base tracking-[0] leading-6"
                      placeholder="Enter your password"
                      defaultValue=""
                    />

                    <img
                      className="absolute top-4 right-4 w-3.5 h-6 pointer-events-none"
                      alt="Password icon"
                      src="https://c.animaapp.com/mfzk4ez1EpTQMT/img/i-4.svg"
                    />
                  </div>
                </div>

                {/* Remember me and forgot password */}
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <Checkbox className="w-5 h-5 bg-white rounded-[1px] border-[0.5px] border-solid border-black" />
                    <Label className="[font-family:'Inter',Helvetica] font-medium text-slate-700 text-sm tracking-[0] leading-[normal] cursor-pointer">
                      Remember me
                    </Label>
                  </div>

                  <Button
                    variant="link"
                    className="p-0 [font-family:'Inter',Helvetica] font-medium text-blue-600 text-sm tracking-[0] leading-5 h-auto"
                  >
                    Forgot password?
                  </Button>
                </div>

                {/* Sign In button */}
                <Button 
                  onClick={handleLogin}
                  className="w-full h-14 rounded-xl border-0 border-none shadow-[0px_10px_15px_#bfdbfe,0px_4px_6px_#bfdbfe] bg-[linear-gradient(90deg,rgba(37,99,235,1)_0%,rgba(29,78,216,1)_100%)] [font-family:'Inter',Helvetica] font-normal text-white text-base text-center tracking-[0] leading-[normal]"
                >
                  Sign In
                </Button>
              </div>

              {/* Divider section */}
              <div className="px-6 lg:px-10 mt-6 translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:600ms]">
                <div className="relative">
                  <Separator className="border-slate-200" />
                  <div className="absolute inset-0 flex justify-center">
                    <span className="bg-white px-4 [font-family:'Inter',Helvetica] font-medium text-slate-500 text-sm tracking-[0] leading-[normal]">
                      Or continue with
                    </span>
                  </div>
                </div>
              </div>

              {/* Google sign in button */}
              <div className="px-6 lg:px-10 pb-6">
                <Button
                  variant="outline"
                  className="w-full h-16 mt-6 flex gap-3 bg-white rounded-xl border-2 border-solid border-slate-200 shadow-[0px_1px_2px_#0000000d] [font-family:'Inter',Helvetica] font-normal text-slate-700 text-base text-center tracking-[0] leading-[normal] translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:800ms]"
                >
                  <img
                    className="w-[19.06px] h-7"
                    alt="Google icon"
                    src="https://c.animaapp.com/mfzk4ez1EpTQMT/img/i-15.svg"
                  />
                  Sign in with Google
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Contact admin section */}
          <div className="mt-6 text-center translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:1000ms]">
            <span className="text-slate-600 [font-family:'Inter',Helvetica] font-normal text-base leading-6">
              Don't have an account?{" "}
            </span>
            <Button
              variant="link"
              className="text-blue-700 p-0 h-auto [font-family:'Inter',Helvetica] font-normal text-base leading-6"
            >
              Contact admin
            </Button>
          </div>

          {/* Footer section */}
          <div className="mt-8 flex justify-center items-center gap-2 translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:1200ms]">
            <img
              className="w-6 h-6"
              alt="FabTechSol logo"
              src="https://c.animaapp.com/mfzk4ez1EpTQMT/img/div-12.svg"
            />
            <span className="[font-family:'Inter',Helvetica] font-medium text-slate-400 text-sm">
              Powered by
            </span>
            <span className="[font-family:'Inter',Helvetica] font-normal text-slate-600 text-sm">
              FabTechSol
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
