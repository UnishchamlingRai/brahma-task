"use client";
import type { ColumnDef } from "@tanstack/react-table";

export const invoiceColumns: ColumnDef<any>[] = [
  {
    accessorKey: "id",
    header: "SN",
    cell: ({ row }) => (
      <li className="text-center font-satoshi-medium list-none">
        {row.index + 1}
      </li>
    ),
  },

  {
    accessorKey: "customer",
    header: () => <h1 className="text-start">Customer Name</h1>,
    cell: ({ row }) => {
      const data = row.original;

      return (
        <li className="text-start font-satoshi-medium pl-2 list-none text-[14px]">
          {data.customer}
        </li>
      );
    },
  },

  {
    accessorKey: "date",
    header: () => <h1 className="text-start">Date</h1>,
    cell: ({ row }) => {
      const date = row.original.date;
      const formatted = new Date(date).toLocaleDateString();

      return (
        <li className="text-start font-satoshi-medium pl-2 list-none text-[14px]">
          {formatted}
        </li>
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
        <li className="text-start font-satoshi-medium pl-2 list-none text-[14px]">
          {formatted}
        </li>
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
        <li className="text-start font-satoshi-medium pl-2 list-none text-[14px]">
          Rs. {total}
        </li>
      );
    },
  },
];
