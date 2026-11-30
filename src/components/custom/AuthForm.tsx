"use client";

import { signinWithGoogle } from "@/utils/actions";
import { Loader2 } from "lucide-react";
import { useFormStatus } from "react-dom";
import { FcGoogle } from "react-icons/fc";
import { Button } from "../ui/button";

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <Button
      formAction={signinWithGoogle}
      variant="soft"
      size="xl"
      className="w-full gap-3 bg-white shadow-sm hover:shadow-md disabled:cursor-not-allowed disabled:opacity-70 [&_svg]:size-5"
      disabled={pending}
    >
      {pending ? (
        <Loader2 className="animate-spin text-[#d2b53b]" />
      ) : (
        <FcGoogle />
      )}
      {pending ? "Signing in..." : "Sign in with Google"}
    </Button>
  );
}

export default function AuthForm() {
  return (
    <div className="w-full">
      <form className="w-full">
        <SubmitButton />
      </form>
    </div>
  );
}
