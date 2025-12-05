"use client";

import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useForm, useFieldArray } from "react-hook-form";
import * as z from "zod";
import { useMutation } from "@tanstack/react-query";
import { toast } from "react-toastify";
import CustomInputField from "@/components/internal-ui/forms/CustomInputField";
import { createInvoice } from "@/app/services/invoiceServices"; // You need to implement this service
import { CustomSheet } from "@/components/internal-ui/CustomSheet";

const invoiceSchema = z.object({
  customer: z.string().min(1, "Customer is required"),
  date: z.string().min(1, "Date is required"),
  dueDate: z.string().min(1, "Due date is required"),
  description: z.string().optional(),
  items: z
    .array(
      z.object({
        item: z.string().min(1, "Item name required"),
        qty: z.number().min(1, "Qty must be at least 1"),
        price: z.number().min(1, "Price must be at least 1"),
      })
    )
    .min(1, "At least one item is required"),
});

type InvoiceFormValues = z.infer<typeof invoiceSchema>;

export function CreateInvoiceForm() {
  const router = useRouter();
  const { mutate, isPending } = useMutation({
    mutationFn: async (data: InvoiceFormValues) => createInvoice(data),
    onSuccess: () => {
      toast.success("Invoice created!");
      router.push("/invoices");
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || "Failed to create invoice");
    },
  });

  const form = useForm<InvoiceFormValues>({
    resolver: zodResolver(invoiceSchema),
    defaultValues: {
      customer: "",
      date: "",
      dueDate: "",
      description: "",
      items: [{ item: "", qty: 1, price: 1 }],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "items",
  });

  function onSubmit(values: InvoiceFormValues) {
    mutate(values);
  }

  return (
    <CustomSheet
      triggerBtn={<Button>Create Invoice</Button>}
      title="Create Invoice"
      description="Fill the form to create a new invoice"
    >
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <CustomInputField
            name="customer"
            label="Customer"
            placeholder="Customer Name"
          />
          <CustomInputField
            name="date"
            label="Date"
            placeholder="YYYY-MM-DD"
            type="date"
          />
          <CustomInputField
            name="dueDate"
            label="Due Date"
            placeholder="YYYY-MM-DD"
            type="date"
          />
          <CustomInputField
            name="description"
            label="Description"
            placeholder="Description (optional)"
          />

          <div>
            <label className="font-semibold">Items</label>
            {fields.map((field, index) => (
              <div key={field.id} className="flex gap-2 mb-2">
                <CustomInputField
                  name={`items.${index}.item`}
                  placeholder="Item name"
                />
                <CustomInputField
                  name={`items.${index}.qty`}
                  placeholder="Qty"
                  type="number"
                />
                <CustomInputField
                  name={`items.${index}.price`}
                  placeholder="Price"
                  type="number"
                />
                <Button
                  type="button"
                  variant="destructive"
                  onClick={() => remove(index)}
                >
                  Remove
                </Button>
              </div>
            ))}
            <Button
              type="button"
              onClick={() => append({ item: "", qty: 1, price: 1 })}
            >
              Add Item
            </Button>
          </div>

          <Button type="submit" className="w-full" disabled={isPending}>
            {isPending ? "Creating..." : "Create Invoice"}
          </Button>
        </form>
      </Form>
    </CustomSheet>
  );
}
