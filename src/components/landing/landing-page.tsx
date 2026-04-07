import { Navbar } from "./navbar";
import { Hero } from "./hero";
import { TrustedBy } from "./trusted-by";
import { FeaturesIntro } from "./features-intro";
import { FeatureBlocks } from "./feature-blocks";
import { Testimonial } from "./testimonial";
import { CtaBanner } from "./cta-banner";
import { Footer } from "./footer";

export function LandingPage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <TrustedBy />
        <FeaturesIntro />
        <FeatureBlocks />
        <Testimonial />
        <CtaBanner />
      </main>
      <Footer />
    </>
  );
}
