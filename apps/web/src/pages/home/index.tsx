import { SiteFooter } from "@/components/partials/site-footer";

import { Built } from "./components/built";
import { Citations } from "./components/citations";
import { Evals } from "./components/evals";
import { Faq } from "./components/faq";
import { FinalCta } from "./components/final-cta";
import { Hero } from "./components/hero";
import { HowItWorks } from "./components/how-it-works";
import { Search } from "./components/search";
import { Statement } from "./components/statement";

const Home = () => (
  <div className="site">
    <Hero />
    <main>
      <Statement />
      <HowItWorks />
      <Search />
      <Citations />
      <Evals />
      <Built />
      <Faq />
      <FinalCta />
    </main>
    <SiteFooter />
  </div>
);

export default Home;
