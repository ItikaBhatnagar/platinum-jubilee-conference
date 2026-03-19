import type { NavigateFn } from "../App";
import AboutSection from "../components/AboutSection";
import Footer from "../components/Footer";
import HeroSection from "../components/HeroSection";
import Navbar from "../components/Navbar";
import RegistrationSection from "../components/RegistrationSection";
import ScheduleSection from "../components/ScheduleSection";

interface Props {
  navigate: NavigateFn;
}

export default function HomePage({ navigate }: Props) {
  return (
    <div className="min-h-screen">
      <Navbar navigate={navigate} />
      <main>
        <HeroSection />
        <AboutSection />
        <ScheduleSection />
        <RegistrationSection />
      </main>
      <Footer navigate={navigate} />
    </div>
  );
}
