import SiteLayout from "@/components/site/SiteLayout";
import Hero from "@/components/site/Hero";
import HowItWorks from "@/components/site/HowItWorks";
import Benefits from "@/components/site/Benefits";
import Equipment from "@/components/site/Equipment";
import Retailers from "@/components/site/Retailers";
import Registration from "@/components/site/Registration";
import useLoaded from "@/hooks/useLoaded";
import { DEFAULT_PROGRAM } from "@/lib/site-constants";

export default function HomePage() {
  const program = useLoaded("public/program/", DEFAULT_PROGRAM);

  return (
    <SiteLayout>
      <Hero program={program.data} />
      <HowItWorks />
      <Benefits />
      <Equipment />
      <Retailers />
      <Registration />
    </SiteLayout>
  );
}
