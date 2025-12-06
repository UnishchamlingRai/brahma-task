import { Button } from "@/components/ui/button";
import InvoiceList from "./_components/InvoiceList";
import { CreateInvoiceForm } from "./_components/CreateInvoiceForm";

export default function UsersPage() {
  return (
    <div className="p-6">
      <div>
        <CreateInvoiceForm />
      </div>
      <InvoiceList />
    </div>
  );
}
