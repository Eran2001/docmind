import { SiteFooter } from "@/components/partials/site-footer";
import { SiteHeader } from "@/components/partials/site-header";

import { Citations } from "./components/citations";
import { Evals } from "./components/evals";
import { Faq } from "./components/faq";
import { FinalCta } from "./components/final-cta";
import { Hero } from "./components/hero";
import { HowDemo } from "./components/how-demo";
import { HybridSearch } from "./components/hybrid-search";
import { Problem } from "./components/problem";
import { Stack } from "./components/stack";

const Home = () => (
  <>
    <SiteHeader />
    <main>
      <Hero />
      <Problem />
      <HowDemo />
      <HybridSearch />
      <Citations />
      <Evals />
      <Stack />
      <Faq />
      <FinalCta />
    </main>
    <SiteFooter />
  </>
);

export default Home;
