import type { Metadata } from "next";
import { ContactClient } from "@/components/ContactClient";

export const metadata: Metadata = {
  title: "Contact – Agrima Dwivedi",
};

export default function ContactPage() {
  return <ContactClient />;
}
