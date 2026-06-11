import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPhone(phone: string) {
  return phone.replace(/(\+91)(\d{5})(\d{5})/, "$1 $2 $3");
}

export function getWhatsAppUrl(message: string) {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/917777888081?text=${encoded}`;
}

export function getCallUrl() {
  return "tel:+917777888081";
}
