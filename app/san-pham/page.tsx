import { redirect } from "next/navigation";
import { productUrl } from "@/data/products";
export default function Page() {
  redirect(productUrl);
}
