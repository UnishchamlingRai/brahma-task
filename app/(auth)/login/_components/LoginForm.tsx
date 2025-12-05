"use client";

import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import * as z from "zod";

import { login } from "@/app/services/authServices";
import CustomInputField from "@/components/internal-ui/forms/CustomInputField";
import { useMutation } from "@tanstack/react-query";
import Link from "next/link";
import { toast } from "react-toastify";

const registerSchema = z.object({
  username: z.string().min(3, "Username must be at least 3 characters"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

type LoginFormValues = z.infer<typeof registerSchema>;

export function LoginForm() {
  const router = useRouter();
  const { mutate, isPending } = useMutation({
    mutationFn: async (data: LoginFormValues) => login(data),
    onSuccess: (response: any) => {
      // Store tokens in local storage
      localStorage.setItem("accessToken", response.accessToken);
      localStorage.setItem("refreshToken", response.refreshToken);
      toast.success("Login successful!");
      router.push("/");
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || "Login failed");
    },
  });

  const form = useForm<LoginFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      username: "",
      password: "",
    },
  });

  async function onSubmit(values: LoginFormValues) {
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
          {isPending ? "Signing In..." : "Sign In"}
        </Button>
        <Link
          href="/register"
          className="block text-center text-sm text-blue-600 hover:underline"
        >
          Do not have an account? Register
        </Link>
      </form>
    </Form>
  );
}
