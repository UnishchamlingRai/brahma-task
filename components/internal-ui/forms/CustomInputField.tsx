import React from "react";
import { useFormContext, UseFormReturn } from "react-hook-form";
import {
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";

interface CustomInputFieldProps {
  name: string;
  placeholder?: string;
  label?: string;
  disabled?: boolean;
  type?: "text" | "password" | "email" | "number" | "date";
  className?: string;
  readOnly?: boolean;
  postfix?: string;
}

const CustomInputField = ({
  name,
  placeholder,
  label,
  disabled = false,
  className = "",
  readOnly = false,
  type = "text",
  postfix = "",
}: CustomInputFieldProps) => {
  const form = useFormContext() as UseFormReturn<any>;
  return (
    <FormField
      control={form.control} // Correct usage of form
      name={name}
      render={({ field }) => {
        return (
          <FormItem className="flex-1 relative">
            <FormLabel className={className}>{label}</FormLabel>
            <FormControl>
              <Input
                readOnly={readOnly}
                disabled={disabled}
                type={type}
                placeholder={placeholder}
                {...field}
              />
            </FormControl>
            <FormMessage />
            {postfix && (
              <span className="absolute right-2 top-[70%] transform -translate-y-1/2 text-gray-500">
                {postfix}
              </span>
            )}
          </FormItem>
        );
      }}
    />
  );
};

export default CustomInputField;
