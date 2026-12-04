import { ErrorBoundary } from "@/components/error-boundary";
import { preload } from "react-dom";
import { HeroSection } from "@/components/site/hero";

export default function HomePage() {
  // The hero background is set in CSS, which the browser only reads late;
  // preloading it lets it download alongside the HTML.
  preload("/images/hero-bg.webp", { as: "image", fetchPriority: "high" });
  return (
    <ErrorBoundary>
      <HeroSection />
    </ErrorBoundary>
  );
}
