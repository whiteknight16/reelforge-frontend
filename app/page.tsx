import { Nav } from "@/components/site/nav";
import { Hero } from "@/components/site/hero";
import { Pipeline } from "@/components/site/pipeline";
import { Features } from "@/components/site/features";
import { Series } from "@/components/site/series";
import { Closing, Footer } from "@/components/site/closing";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Pipeline />
        <Features />
        <Series />
        <Closing />
      </main>
      <Footer />
    </>
  );
}
