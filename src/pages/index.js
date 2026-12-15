import SiteLayout from "@/components/site/SiteLayout";
import Hero from "@/components/site/Hero";
import Marquee from "@/components/site/Marquee";
import Grant from "@/components/site/Grant";
import Qualify from "@/components/site/Qualify";
import Urgency from "@/components/site/Urgency";
import HowItWorks from "@/components/site/HowItWorks";
import Benefits from "@/components/site/Benefits";
import Equipment from "@/components/site/Equipment";
import Partners from "@/components/site/Partners";
import Registration from "@/components/site/Registration";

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
