import { Button } from "@/components/ui/button";
import { CalendarDays, ChevronDown, MapPin } from "lucide-react";
import { motion } from "motion/react";

function TopographicLines() {
  return (
    <svg
      viewBox="0 0 1200 700"
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 w-full h-full opacity-[0.12] pointer-events-none"
      aria-hidden="true"
    >
      {[
        "M-50,180 C150,140 350,260 550,200 C750,140 950,300 1250,220",
        "M-50,250 C200,190 400,340 600,270 C800,200 1000,370 1250,290",
        "M-50,330 C180,280 380,420 580,350 C780,280 980,440 1250,360",
        "M-50,420 C160,370 380,490 600,430 C820,370 1020,510 1250,440",
        "M-50,510 C200,460 400,580 620,510 C840,440 1050,590 1250,520",
        "M-50,120 C120,80  320,180 520,120 C720,60  920,200 1250,140",
        "M-50,600 C220,560 420,660 640,600 C860,540 1060,660 1250,610",
        "M200,30  C350,-20 550,80  750,10  C950,-60 1100,80 1250,30",
      ].map((d) => (
        <path
          key={d}
          d={d}
          fill="none"
          stroke="oklch(var(--pale-gold))"
          strokeWidth="1.2"
        />
      ))}
    </svg>
  );
}

export default function HeroSection() {
  const scrollToRegistration = () => {
    document
      .querySelector("#registration")
      ?.scrollIntoView({ behavior: "smooth" });
  };
  const scrollToSchedule = () => {
    document.querySelector("#schedule")?.scrollIntoView({ behavior: "smooth" });
  };
  const scrollToAbout = () => {
    document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden bg-hero-bg pt-16"
      style={{
        background:
          "linear-gradient(135deg, oklch(0.10 0.025 155) 0%, oklch(0.08 0.015 170) 50%, oklch(0.12 0.020 200) 100%)",
      }}
    >
      {/* Topographic overlay */}
      <TopographicLines />

      {/* Background Earth image with overlay */}
      <div
        className="absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            "url('/assets/generated/hero-earth-geology.dim_1200x800.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center right",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-hero-bg via-hero-bg/80 to-transparent" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 py-20 grid md:grid-cols-2 gap-12 items-center w-full">
        {/* Left text column */}
        <div className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <span className="inline-flex items-center gap-2 bg-moss/30 border border-moss/50 text-offwhite px-4 py-1.5 rounded-full text-sm font-medium backdrop-blur-sm">
              75th Anniversary Celebration
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="font-playfair text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight"
            style={{ color: "oklch(var(--off-white))" }}
          >
            Platinum Jubilee
            <br />
            <span className="topo-text">International</span>
            <br />
            Conference
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
          >
            <span
              className="inline-block px-5 py-2 rounded-full text-sm font-semibold border"
              style={{
                background: "oklch(0.40 0.10 148 / 0.3)",
                borderColor: "oklch(var(--moss))",
                color: "oklch(var(--pale-gold))",
              }}
            >
              ✦ Science for the Sustainable Earth
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.55 }}
            className="space-y-2"
          >
            <div className="flex items-center gap-2 text-offwhite/70">
              <CalendarDays className="w-4 h-4 text-gold flex-shrink-0" />
              <span className="text-sm">2–4 November 2026</span>
            </div>
            <div className="flex items-center gap-2 text-offwhite/70">
              <MapPin className="w-4 h-4 text-gold flex-shrink-0" />
              <span className="text-sm">
                Department of Geology &amp; Geophysics, IIT Kharagpur
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.7 }}
            className="flex flex-wrap gap-3 pt-2"
          >
            <Button
              onClick={scrollToRegistration}
              className="bg-moss hover:bg-moss-light text-white px-7 py-2.5 h-auto rounded-full font-semibold transition-all hover:shadow-lg"
              data-ocid="hero.register_button"
            >
              Register Now
            </Button>
            <Button
              onClick={scrollToSchedule}
              variant="outline"
              className="border-moss text-offwhite hover:bg-moss/20 px-7 py-2.5 h-auto rounded-full font-semibold bg-transparent"
              data-ocid="hero.schedule_button"
            >
              View Schedule
            </Button>
          </motion.div>
        </div>

        {/* Right: Earth visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.0, delay: 0.3 }}
          className="hidden md:flex items-center justify-center"
        >
          <div
            className="relative w-80 h-80 lg:w-[420px] lg:h-[420px] rounded-full overflow-hidden shadow-2xl"
            style={{ border: "2px solid oklch(var(--moss) / 0.5)" }}
          >
            <img
              src="/assets/generated/hero-earth-geology.dim_1200x800.jpg"
              alt="Earth from space — geology and continents"
              className="w-full h-full object-cover"
            />
            <div
              className="absolute inset-0 rounded-full"
              style={{
                background:
                  "radial-gradient(circle at 70% 30%, transparent 40%, oklch(0.10 0.025 155 / 0.6) 100%)",
              }}
            />
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <button
        type="button"
        onClick={scrollToAbout}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-offwhite/40 hover:text-offwhite/80 transition-colors animate-bounce"
        aria-label="Scroll down"
      >
        <ChevronDown className="w-7 h-7" />
      </button>
    </section>
  );
}
