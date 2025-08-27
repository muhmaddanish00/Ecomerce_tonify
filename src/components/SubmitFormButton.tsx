"use client";

import { useFormStatus } from "react-dom";

type ButtonProps = {
  children: React.ReactNode;
  className?: string;
} & React.ComponentProps<"button">;

const SubmitFormButton = ({ children, className }: ButtonProps) => {
  const { pending } = useFormStatus(); // ✅ detects server action status

  return (
    <button
      type="submit"
      className={`btn btn-primary ${className}`}
      disabled={pending}
    >
      {pending && <span className="loading loading-spinner loading-xs mr-2" />}
      {children}
    </button>
  );
};

export default SubmitFormButton;
