"use client";
import type { ColumnDef } from "@tanstack/react-table";
import { useState } from "react";
import { ChevronDown, ChevronRight } from "lucide-react";

// Sub-table component for items
function ItemsTable({ items }: { items: any[] }) {
  return (
    <div className="mt-2 ml-6 bg-gray-50 rounded-lg p-3">
      <h4 className="font-semibold mb-2 text-sm">Items:</h4>
      <table className="w-full border border-gray-200 rounded">
        <thead>
          <tr className="bg-gray-100">
            <th className="border px-3 py-2 text-left text-xs">Item</th>
            <th className="border px-3 py-2 text-left text-xs">Qty</th>
            <th className="border px-3 py-2 text-left text-xs">Price</th>
            <th className="border px-3 py-2 text-left text-xs">Subtotal</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item, idx) => (
            <tr key={idx} className="hover:bg-gray-50">
              <td className="border px-3 py-2 text-sm">{item.item}</td>
              <td className="border px-3 py-2 text-sm">{item.qty}</td>
              <td className="border px-3 py-2 text-sm">Rs. {item.price}</td>
              <td className="border px-3 py-2 text-sm">
                Rs. {item.qty * item.price}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// Expandable cell component
function ExpandableCell({ row }: { row: any }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const items = row.original.items || [];

  return (
    <div>
      <div className="flex items-center justify-between">
        <span className="text-start font-satoshi-medium text-[14px]">
          {row.original.customer}
        </span>
        {items.length > 0 && (
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="ml-2 p-1 hover:bg-gray-100 rounded"
          >
            {isExpanded ? (
              <ChevronDown size={16} />
            ) : (
              <ChevronRight size={16} />
            )}
          </button>
        )}
      </div>
      {isExpanded && <ItemsTable items={items} />}
    </div>
  );
}

export const invoiceColumns: ColumnDef<any>[] = [
  {
    accessorKey: "id",
    header: "SN",
    cell: ({ row }) => (
      <div className="text-center font-satoshi-medium">{row.index + 1}</div>
    ),
  },

  {
    accessorKey: "customer",
    header: () => <h1 className="text-start">Customer Name</h1>,
    cell: ({ row }) => <ExpandableCell row={row} />,
  },

  {
    accessorKey: "date",
    header: () => <h1 className="text-start">Date</h1>,
    cell: ({ row }) => {
      const date = row.original.date;
      const formatted = new Date(date).toLocaleDateString();

      return (
        <div className="text-start font-satoshi-medium text-[14px]">
          {formatted}
        </div>
      );
    },
  },

  {
    accessorKey: "dueDate",
    header: () => <h1 className="text-start">Due Date</h1>,
    cell: ({ row }) => {
      const date = row.original.dueDate;
      const formatted = new Date(date).toLocaleDateString();

      return (
        <div className="text-start font-satoshi-medium text-[14px]">
          {formatted}
        </div>
      );
    },
  },

  {
    accessorKey: "description",
    header: () => <h1 className="text-start">Description</h1>,
    cell: ({ row }) => {
      return (
        <div className="text-start font-satoshi-medium text-[14px]">
          {row.original.description || "N/A"}
        </div>
      );
    },
  },

  {
    accessorKey: "total",
    header: () => <h1 className="text-start">Total Amount</h1>,
    cell: ({ row }) => {
      const items = row.original.items || [];

      const total = items.reduce(
        (sum: number, item: any) => sum + item.qty * item.price,
        0
      );

      return (
        <div className="text-start font-satoshi-medium text-[14px]">
          Rs. {total.toLocaleString()}
        </div>
      );
    },
  },
];
