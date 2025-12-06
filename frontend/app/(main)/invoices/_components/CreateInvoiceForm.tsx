"use client";

import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useForm, useFieldArray } from "react-hook-form";
import * as z from "zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import CustomInputField from "@/components/internal-ui/forms/CustomInputField";
import { createInvoice } from "@/app/services/invoiceServices"; // You need to implement this service
import { CustomSheet } from "@/components/internal-ui/custom-ui/CustomSheet";
import { invoiceQueryKey } from "../invoiceQueryKey";
import { useState } from "react";
import { PlusCircle, Trash } from "lucide-react";
import CustomTooltip from "@/components/internal-ui/custom-ui/CustomTooltip";

const invoiceSchema = z.object({
  customer: z.string().min(1, "Customer is required"),
  date: z.string().min(1, "Date is required"),
  dueDate: z.string().min(1, "Due date is required"),
  description: z.string().optional(),
  items: z
    .array(
      z.object({
        item: z.string().min(1, "Item name required"),
        qty: z.string().min(1, "Qty must be at least 1"),
        price: z.string().min(1, "Price must be at least 1"),
      })
    )
    .min(1, "At least one item is required"),
});

type InvoiceFormValues = z.infer<typeof invoiceSchema>;

export function CreateInvoiceForm() {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const queryClient = useQueryClient();
  const { mutate, isPending } = useMutation({
    mutationFn: async (data: InvoiceFormValues) => createInvoice(data),
    onSuccess: () => {
      toast.success("Invoice created!");
      queryClient.invalidateQueries({ queryKey: [invoiceQueryKey] });
      setIsOpen(false);
    },
    onError: (error: any) => {
      console.log("Failed to create invoice:", error.message);
      toast.error("Failed to create invoice");
    },
  });

  const form = useForm<InvoiceFormValues>({
    resolver: zodResolver(invoiceSchema),
    defaultValues: {
      customer: "",
      date: "",
      dueDate: "",
      description: "",
      items: [{ item: "", qty: "1", price: "1" }],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "items",
  });

  function onSubmit(values: InvoiceFormValues) {
    console.log("Submitting invoice:", values);
    mutate(values);
  }

  return (
    <CustomSheet
      footer={
        <Button
          form="create"
          type="submit"
          className="w-full"
          disabled={isPending}
        >
          {isPending ? "Creating..." : "Create Invoice"}
        </Button>
      }
      isOpen={isOpen}
      setIsOpen={setIsOpen}
      triggerBtn={<Button>Create Invoice</Button>}
      title="Create Invoice"
      description="Fill the form to create a new invoice"
    >
      <Form {...form}>
        <form
          style={{
            scrollbarWidth: "thin",
          }}
          id="create"
          onSubmit={form.handleSubmit(onSubmit)}
          className="space-y-6 px-2 overflow-auto"
        >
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
            type="textarea"
            name="description"
            label="Description"
            placeholder="Description (optional)"
          />

          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <label className="font-semibold text-xl">Items</label>
              <CustomTooltip
                content="Add Item"
                trigger={
                  <button
                    className=" cursor-pointer "
                    type="button"
                    onClick={() => append({ item: "", qty: "1", price: "1" })}
                  >
                    <PlusCircle className="text-primary" size={20} />
                  </button>
                }
              />
            </div>{" "}
            <div className="flex flex-col gap-2">
              {fields.map((field, index) => (
                <div key={field.id} className="flex gap-2 mb-2">
                  <CustomInputField
                    label="Name"
                    name={`items.${index}.item`}
                    placeholder="Item name"
                  />
                  <CustomInputField
                    label="Qty"
                    name={`items.${index}.qty`}
                    placeholder="Qty"
                    type="number"
                  />
                  <CustomInputField
                    label="Price"
                    name={`items.${index}.price`}
                    placeholder="Price"
                    type="number"
                  />
                  <button type="button" onClick={() => remove(index)}>
                    <Trash className="text-destructive" size={20} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </form>
      </Form>
    </CustomSheet>
  );
}
