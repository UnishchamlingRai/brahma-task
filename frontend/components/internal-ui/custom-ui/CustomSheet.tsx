import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { Dispatch } from "react";

interface CustomSheetProps {
  title?: string;
  description?: string;
  triggerBtn: React.ReactNode;
  children: React.ReactNode;
  footer?: React.ReactNode;
  isOpen?: boolean;
  setIsOpen?: Dispatch<React.SetStateAction<boolean>>;
  containerClassName?: string;
  titleClassName?: string;
  descriptionClassName?: string;
}
export function CustomSheet({
  title,
  description,
  triggerBtn,
  children,
  footer,
  isOpen,
  setIsOpen,
  containerClassName,
  titleClassName,
  descriptionClassName,
}: CustomSheetProps) {
  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger asChild>{triggerBtn}</SheetTrigger>
      <SheetContent className={cn("p-4 ", containerClassName)}>
        <SheetHeader>
          <SheetTitle className={titleClassName}>{title}</SheetTitle>
          <SheetDescription className={descriptionClassName}>
            {description}
          </SheetDescription>
        </SheetHeader>
        {children}
        <SheetFooter>{footer}</SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
