"use client";
import { DataTable } from "@/components/internal-ui/custom-ui/DataTable";
import { invoiceColumns } from "./invoiceColumns";
import { useQuery } from "@tanstack/react-query";
import { getAllInvoices } from "@/app/services/invoiceServices";
import { invoiceQueryKey } from "../invoiceQueryKey";
import { useSession } from "next-auth/react";

export default function InvoiceList() {
  const { isPending, data } = useQuery({
    queryKey: [invoiceQueryKey],
    queryFn: async () => getAllInvoices(),
  });
  const auth = useSession();
  console.log("Auth session data:", auth.data);
  console.log("Invoices data:", data?.data?.invoices);
  const invoicesList = data?.data?.invoices || [];
  return (
    <div className="p-6">
      <DataTable columns={invoiceColumns} data={invoicesList} />
    </div>
  );
}
