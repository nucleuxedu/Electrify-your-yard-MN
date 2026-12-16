import SiteLayout from "@/modules/marketing/components/SiteLayout";
import Hero from "@/modules/marketing/components/Hero";
import Marquee from "@/modules/marketing/components/Marquee";
import Grant from "@/modules/marketing/components/Grant";
import Qualify from "@/modules/marketing/components/Qualify";
import Urgency from "@/modules/marketing/components/Urgency";
import HowItWorks from "@/modules/marketing/components/HowItWorks";
import Benefits from "@/modules/marketing/components/Benefits";
import Equipment from "@/modules/marketing/components/Equipment";
import Partners from "@/modules/marketing/components/Partners";
import Registration from "@/modules/marketing/components/Registration";

export default function HomePage() {
  return (
    <SiteLayout>
      <Hero />
      <Marquee />
      <Grant />
      <Qualify />
      <Urgency />
      <HowItWorks />
      <Benefits />
      <Equipment />
      <Partners />
      <Registration />
    </SiteLayout>
  );
}
