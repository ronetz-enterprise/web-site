import { Benefits } from "@/components/home/benefits";
import { Faq } from "@/components/home/faq";
import { FinalCall } from "@/components/home/final-call";
import { GettingStarted } from "@/components/home/getting-started";
import { Hero } from "@/components/home/hero";
import { Highlights } from "@/components/home/highlights";
import { ManagerTools } from "@/components/home/manager-tools";
import { Pricing } from "@/components/home/pricing";
import { Purchase } from "@/components/home/purchase";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Highlights />
      <Purchase />
      <Benefits />
      <ManagerTools />
      <Pricing />
      <GettingStarted />
      <Faq />
      <FinalCall />
    </>
  );
}
