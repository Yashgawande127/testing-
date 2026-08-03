import "./Home.css";
import Hero from "../../components/Hero/Hero";
import FeatureCards from "../../components/FeatureCards";
import BottomSection from "../../components/BottomSection";

export default function Home() {
  return (
    <main className="home">
      {/* Background Glow */}
      <div className="backgroundGlow one" aria-hidden="true"></div>
      <div className="backgroundGlow two" aria-hidden="true"></div>

      {/* Main Content */}
      <div className="homeContent">
        <Hero />
        <FeatureCards />
        <BottomSection />
      </div>

      
    </main>
  );
}