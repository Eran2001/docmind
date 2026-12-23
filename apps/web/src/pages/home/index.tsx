import { useRef } from "react";

import { Seam } from "@/components/shared/seam";
import { Topbar } from "@/components/partials/topbar";
import { SiteFooter } from "@/components/partials/site-footer";

import { Built } from "./components/built";
import { Citations } from "./components/citations";
import { Evals } from "./components/evals";
import { Faq } from "./components/faq";
import { FinalCta } from "./components/final-cta";
import { useScrollMotion } from "@/hooks/use-scroll-motion";

import { Hero } from "./components/hero";
import { HowItWorks } from "./components/how-it-works";
import { Pile } from "./components/pile";
import { Search } from "./components/search";
import { Showcase } from "./components/showcase";
import { Statement } from "./components/statement";

const Home = () => {
  const page = useRef<HTMLDivElement>(null);
  useScrollMotion(page);

  return (
    <div className="site" ref={page}>
      <Topbar />
      <Hero />
      <main>
        <Showcase />
        <Statement />
        <Pile />
        <HowItWorks />
        <Search />
        <Citations />
        <Evals />
        <Seam tone="--night" seed={3} />
        <Built />
        <Faq />
        <Seam tone="--mark" seed={11} />
        <FinalCta />
      </main>
      <SiteFooter />
    </div>
  );
};

export default Home;
