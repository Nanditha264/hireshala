import React, { useState } from "react";
import { Eye, EyeOff, KeyRound } from "lucide-react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { changePassword } from "../../../../services/candidate/candidate-auth/candidate-change";
import toast from "react-hot-toast";

const passwordSchema = z
  .object({
    currentPassword: z
      .string()
      .min(1, "Please enter your current password"),

    newPassword: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .max(50, "Password must not exceed 50 characters")
      .regex(
        /[A-Z]/,
        "Password must contain at least one uppercase letter"
      )
      .regex(
        /[a-z]/,
        "Password must contain at least one lowercase letter"
      )
      .regex(
        /\d/,
        "Password must contain at least one number"
      )
      .regex(
        /[@#$!%&*]/,
        "Password must contain at least one special character (@ # $ ! % & *)"
      ),

    confirmPassword: z
      .string()
      .min(1, "Please confirm your password"),
  })
  .refine(
    (data) => data.newPassword === data.confirmPassword,
    {
      message: "Passwords do not match",
      path: ["confirmPassword"],
    }
  );

const AccountCredentials = () => {
  const [showPassword, setShowPassword] = useState({
    current: false,
    new: false,
    confirm: false,
  });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(passwordSchema),
    mode: "onBlur",
    defaultValues: {
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    },
  });

  const togglePassword = (field) => {
    setShowPassword((prev) => ({
      ...prev,
      [field]: !prev[field],
    }));
  };

const onSubmit = async (data) => {
  try {
    const response = await changePassword(data);

    if (!response.success) {
      toast.error(response.message || "Failed to change password");
      return;
    }

    reset();

    setShowPassword({
      current: false,
      new: false,
      confirm: false,
    });

    toast.success("Password changed successfully!");
  } catch (error) {
    console.error("Failed to change password:", error);

    toast.error(
      error?.message || "Something went wrong while changing password"
    );
  }
};
  return (
    <section className="w-full">
      {/* Heading */}
      <div className="mb-6">
        <h1 className="font-inter text-xl font-bold text-[#111C2D] sm:text-2xl">
          Account & Credentials
        </h1>

        <p className="mt-1 text-sm text-[#414755] sm:text-base">
          Configure security clearances and manage active sessions
        </p>
      </div>

      {/* Card */}
      <div className="w-full rounded-xl border border-[#E5E7EB] bg-white p-5 shadow-[0_4px_4px_0px_#00000040] sm:p-7">
        {/* Card Header */}
        <div className="mb-6 flex items-center gap-2">
          <KeyRound
            size={20}
            strokeWidth={2.5}
            className="rotate-45 text-[#0069DC]"
            aria-hidden="true"
          />

          <h2 className="font-inter text-base font-semibold text-[#111C2D] sm:text-lg">
            Change Password Key
          </h2>
        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          noValidate
        >
          {/* Inputs */}
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
            {/* Current Password */}
            <PasswordInput
              id="currentPassword"
              label="Current Password"
              type={showPassword.current ? "text" : "password"}
              register={register}
              error={errors.currentPassword?.message}
              isVisible={showPassword.current}
              onToggle={() => togglePassword("current")}
            />

            {/* New Password */}
            <PasswordInput
              id="newPassword"
              label="New Secure Password"
              type={showPassword.new ? "text" : "password"}
              register={register}
              error={errors.newPassword?.message}
              isVisible={showPassword.new}
              onToggle={() => togglePassword("new")}
            />

            {/* Confirm Password */}
            <PasswordInput
              id="confirmPassword"
              label="Confirm New Password"
              type={showPassword.confirm ? "text" : "password"}
              register={register}
              error={errors.confirmPassword?.message}
              isVisible={showPassword.confirm}
              onToggle={() => togglePassword("confirm")}
            />
          </div>

          {/* Button */}
          <div className="mt-6 flex justify-start xl:justify-end">
            <button
              type="submit"
              disabled={isSubmitting}
              className="group inline-flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-xl border-2 border-transparent px-10 py-3.5 font-inter text-[16px] font-semibold text-white shadow-md transition-all duration-200 hover:scale-[1.02] hover:border-white hover:shadow-[0px_3px_6px_0px_#2664EB] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto md:text-lg"
              style={{
                background:
                  "linear-gradient(270.23deg, #005FF9 0.01%, #003893 99.82%)",
              }}
            >
              {isSubmitting
                ? "Updating Password..."
                : "Confirm New Password"}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

const PasswordInput = ({
  id,
  label,
  type,
  register,
  error,
  isVisible,
  onToggle,
}) => {
  return (
    <div className="w-full">
      <label
        htmlFor={id}
        className="mb-2 block font-inter text-sm font-semibold text-[#4B5563]"
      >
        {label}
      </label>

      <div className="relative">
        <input
          id={id}
          type={type}
          autoComplete={
            id === "currentPassword"
              ? "current-password"
              : "new-password"
          }
          placeholder="Enter your password"
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          className={`h-12 w-full rounded-lg border bg-[#F7F9FC] px-4 pr-12 text-sm font-medium text-[#1F2937] outline-none transition placeholder:text-[#374151] ${
            error
              ? "border-red-500 focus:border-red-500 focus:ring-2 focus:ring-red-100"
              : "border-transparent focus:border-[#0069DC] focus:ring-2 focus:ring-blue-100"
          }`}
          {...register(id, {
            onChange: (e) => {
              e.target.value = e.target.value.replace(
                /[^A-Za-z0-9@#$!%&*]/g,
                ""
              );
            },
          })}
        />

        <button
          type="button"
          onClick={onToggle}
          aria-label={
            isVisible ? `Hide ${label}` : `Show ${label}`
          }
          className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-[#737B8B] transition hover:text-[#1F2937] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0069DC]"
        >
         {isVisible ? (
  <Eye size={20} aria-hidden="true" />
) : (
  <EyeOff size={20} aria-hidden="true" />
)}
        </button>
      </div>

      {error && (
        <p
          id={`${id}-error`}
          role="alert"
          className="mt-1.5 font-inter text-xs font-medium text-red-600"
        >
          {error}
        </p>
      )}
    </div>
  );
};

export default AccountCredentials;