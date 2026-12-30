import { Section } from "@/components/ui/section";
import { purchase } from "@/content/home";
import { PurchaseDemo } from "./purchase-demo";

/** L'achat à essayer. */
export function Purchase() {
  return (
    <Section id="achat">
      <PurchaseDemo {...purchase} />
    </Section>
  );
}
