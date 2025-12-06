"use client";
import { authInstance } from "./interceptors";

export function getAllInvoices() {
  return authInstance.get("/invoices");
}
export function getOneInvoice(id: string) {
  return authInstance.get(`/invoices/${id}`);
}
export function createInvoice(data: any) {
  return authInstance.post("/invoices", data);
}
export function updateInvoice(id: string, data: any) {
  return authInstance.put(`/invoices/${id}`, data);
}
export function deleteInvoice(id: string) {
  return authInstance.delete(`/invoices/${id}`);
}
