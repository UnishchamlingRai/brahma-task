import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

interface CustomSheetProps {
  title?: string;
  description?: string;
  triggerBtn: React.ReactNode;
  children: React.ReactNode;
  footer?: React.ReactNode;
}
export function CustomSheet({
  title,
  description,
  triggerBtn,
  children,
  footer,
}: CustomSheetProps) {
  return (
    <Sheet>
      <SheetTrigger asChild>{triggerBtn}</SheetTrigger>
      <SheetContent className="p-4">
        <SheetHeader>
          <SheetTitle>{title}</SheetTitle>
          <SheetDescription>{description}</SheetDescription>
        </SheetHeader>
        {children}
        <SheetFooter>{footer}</SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
