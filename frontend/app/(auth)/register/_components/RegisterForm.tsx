"use client";

import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import * as z from "zod";

import CustomInputField from "@/components/internal-ui/forms/CustomInputField";
import Link from "next/link";
import { useMutation } from "@tanstack/react-query";
import { register } from "@/app/services/authServices";
import { toast } from "react-toastify";

const registerSchema = z.object({
  username: z.string().min(3, "Username must be at least 3 characters"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

type RegisterFormValues = z.infer<typeof registerSchema>;

export function RegisterForm() {
  const router = useRouter();

  const { mutate, isPending } = useMutation({
    mutationFn: async (data: RegisterFormValues) => register(data),
    onSuccess: (data) => {
      console.log("Registration successful:", data);
      toast.success("Registration successful!");
      router.push("/login");
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || "Registration failed");
    },
  });

  const form = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      username: "",
      password: "",
    },
  });

  async function onSubmit(values: RegisterFormValues) {
    mutate(values);
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <CustomInputField
          placeholder="Enter Username"
          name="username"
          label="Username"
        />
        <CustomInputField
          placeholder="Enter Password"
          name="password"
          label="Password"
          type="password"
        />
        <Button type="submit" className="w-full" disabled={isPending}>
          {isPending ? "Signing Up..." : "Sign Up"}
        </Button>
        <Link
          href="/login"
          className="block text-center text-sm text-blue-600 hover:underline"
        >
          Already have an account? Login
        </Link>
      </form>
    </Form>
  );
}
