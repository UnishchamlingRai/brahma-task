import { useFormContext, UseFormReturn } from "react-hook-form";
import { useState } from "react";
import { cn } from "@/lib/utils";

import { Eye, EyeOff } from "lucide-react";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";

interface CustomInputFieldProps {
  name: string;
  placeholder?: string;
  label?: string;

  disabled?: boolean;
  type?:
    | "textarea"
    | "text"
    | "email"
    | "password"
    | "number"
    | "tel"
    | "time"
    | "date";
  className?: string;
  readOnly?: boolean;
  required?: boolean;
  defaultValue?: string;
  isHorizontal?: boolean;
  formItemClass?: string;
  labelClass?: string;
  onChange?: (value: string) => void; // Optional onChange handler
  showButton?: boolean; // Show/hide button for password fields
}

const CustomInputField = ({
  name,
  placeholder,
  label,

  disabled = false,
  className = "",
  readOnly = false,
  required = false,
  type = "text",
  isHorizontal = false,
  formItemClass = "",
  labelClass = "",
  onChange,
  showButton = true,
}: CustomInputFieldProps) => {
  const form = useFormContext();
  const [showPassword, setShowPassword] = useState(false);

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const getInputType = () => {
    if (type === "password" && showPassword) {
      return "text";
    }
    return type;
  };

  return (
    <FormField
      control={form.control} // Correct usage of form
      name={name}
      render={({ field }) => {
        return (
          <FormItem className={cn(isHorizontal ? "flex" : "", formItemClass)}>
            <FormLabel
              htmlFor={name}
              className={cn(
                "text-generic-black paragraph-medium font-satoshi-medium-500",
                labelClass
              )}
            >
              {label}
              {required && <span>*</span>}
            </FormLabel>
            <FormControl>
              {type === "textarea" ? (
                <Textarea
                  id={name}
                  // required={required}
                  disabled={disabled}
                  className={cn("min-h-[120px] rounded-[8px]", className)}
                  readOnly={readOnly}
                  placeholder={placeholder}
                  {...field}
                  onChange={(e) => {
                    field.onChange(e.target.value);
                    if (onChange) {
                      onChange(e.target.value);
                    }
                  }}
                />
              ) : (
                <div className="relative">
                  <Input
                    id={name}
                    // required={required}
                    min={0}
                    className={cn(
                      "rounded-[8px] custom-time-input",
                      type === "password" && showButton ? "pr-10" : "",
                      className
                    )}
                    readOnly={readOnly}
                    disabled={disabled}
                    type={getInputType()}
                    placeholder={placeholder}
                    {...field}
                    onChange={(e) => {
                      field.onChange(e.target.value);
                      if (onChange) {
                        onChange(e.target.value);
                      }
                    }}
                  />
                  {type === "password" && showButton && (
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="absolute rounded-l-none right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                      onClick={togglePasswordVisibility}
                      disabled={disabled}
                    >
                      {showPassword ? (
                        <Eye className="h-4 w-4" />
                      ) : (
                        <EyeOff className="h-4 w-4" />
                      )}
                    </Button>
                  )}
                </div>
              )}
            </FormControl>
            <FormMessage />
          </FormItem>
        );
      }}
    />
  );
};

export default CustomInputField;
