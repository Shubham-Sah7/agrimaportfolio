import type { Metadata } from "next";
import { ContactClient } from "@/components/ContactClient";

export const metadata: Metadata = {
  title: "Contact – KARO",
};

export default function ContactPage() {
  return <ContactClient />;
}
