import type { Metadata } from "next";
import WorkGrid from "@/components/WorkGrid";

export const metadata: Metadata = {
  title: "Work",
  description: "Websites, products and brands designed by Ridwan at Excelia Studio.",
};

export default function Work() {
  return <WorkGrid />;
}
