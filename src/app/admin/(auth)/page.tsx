"use client";
import LoginForm from "@/modules/admin/auth/login-form";
import Image from "next/image";
import Link from "next/link";

const Login = () => {
  return (
    <div className="w-full h-screen flex items-center bg-white">
      {/* image */}
      <div className="w-full h-full bg-primary/10">
        <Image
          src="/images/hero-national-theatre-ext-5.jpg"
          alt="National Theatre"
          className="h-full w-full object-cover"
          width={1920}
          height={1080}
        />
      </div>

      {/* login form */}
      <div className="absolute top-0 right-0 w-full lg:w-1/2 h-full flex flex-col items-center justify-center bg-linear-to-r from-secondary-alt/0 via-secondary-alt/30 to-secondary-alt/70">
        <div
          className="w-11/12 xs:w-5/6 md:w-2/3 xl:w-1/2 max-h-5/6 flex flex-col gap-4 bg-white p-8 rounded-none border overflow-y-auto"
          onWheel={(e) => e.stopPropagation()}
          onTouchMove={(e) => e.stopPropagation()}
        >
          <h3 className="text-2xl font-semibold p-4">Admin Login</h3>
          <LoginForm />
          {/* <div className="text-center text-xs text-secondary-alt/50">
            Don't have an account?{" "}
            <Link href="/admin/register" className="text-secondary-alt/80">
              Register here
            </Link>{" "}
            instead.
          </div> */}
        </div>
      </div>
    </div>
  );
};

export default Login;
