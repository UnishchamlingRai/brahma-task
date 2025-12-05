"use client";
import { DataTable } from "@/components/internal-ui/DataTable";
import { invoiceColumns } from "./invoiceColumns";
import { useQuery } from "@tanstack/react-query";
import { getAllInvoices } from "@/app/services/invoiceServices";
import { invoiceQueryKey } from "../invoiceQueryKey";

export const invoiceData = [
  {
    id: 1,
    customer: "Unish Gurung",
    date: "2025-01-10",
    dueDate: "2025-01-17",
    description: "Website redesign project",
    items: [
      { item: "Homepage UI", qty: 1, price: 15000 },
      { item: "Dashboard UI", qty: 2, price: 12000 },
      { item: "Responsive Fix", qty: 1, price: 5000 },
    ],
  },
  {
    id: 2,
    customer: "Alex Sharma",
    date: "2025-01-12",
    dueDate: "2025-01-19",
    description: "Mobile app UI design",
    items: [
      { item: "Login Page", qty: 1, price: 4000 },
      { item: "Profile Page", qty: 1, price: 3500 },
      { item: "Settings UI", qty: 1, price: 3000 },
    ],
  },
  {
    id: 3,
    customer: "Sita Lama",
    date: "2025-01-18",
    dueDate: "2025-01-25",
    description: "E-commerce website setup",
    items: [
      { item: "Landing Page", qty: 1, price: 10000 },
      { item: "Products Page", qty: 2, price: 8000 },
      { item: "Checkout Page", qty: 1, price: 6000 },
    ],
  },
];

export default function InvoiceList() {
  const { isPending, data } = useQuery({
    queryKey: [invoiceQueryKey],
    queryFn: async () => getAllInvoices(),
  });
  console.log("Invoices data:", data);

  return (
    <div className="p-6">
      <DataTable columns={invoiceColumns} data={invoiceData} />
    </div>
  );
}
