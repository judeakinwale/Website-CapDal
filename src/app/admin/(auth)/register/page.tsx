"use client";
import RegisterForm from "@/modules/admin/auth/register-form";
import Image from "next/image";
import Link from "next/link";

const Register = () => {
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

      {/* register form */}
      <div className="absolute top-0 right-0 w-1/2 h-full flex flex-col items-center justify-center bg-linear-to-r from-secondary-alt/0 via-secondary-alt/30 to-secondary-alt/70">
        <div
          className="w-1/2 max-h-5/6 flex flex-col gap-4 bg-white p-8 rounded-none border overflow-y-auto"
          onWheel={(e) => e.stopPropagation()}
          onTouchMove={(e) => e.stopPropagation()}
        >
          <h3 className="text-2xl font-semibold p-4">Admin Register</h3>
          {/* <RegisterForm /> */}
          <div className="text-center text-xs text-secondary-alt/50">
            Already have an account?{" "}
            <Link href="/admin" className="text-secondary-alt/80">
              Login here
            </Link>{" "}
            instead.
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
