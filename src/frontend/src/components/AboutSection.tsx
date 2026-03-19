import { CheckCircle2 } from "lucide-react";
import { useScrollAnimation } from "../hooks/useScrollAnimation";

const FOCUS_AREAS = [
  "Solid Earth Sciences & Tectonics",
  "Environmental Geosciences",
  "Energy Resources & Exploration",
  "Geohazards & Disaster Risk",
  "Sustainable Geosciences",
  "Geophysical Imaging & Modelling",
];

export default function AboutSection() {
  const { ref: textRef, isVisible: textVisible } =
    useScrollAnimation<HTMLDivElement>();
  const { ref: imgRef, isVisible: imgVisible } =
    useScrollAnimation<HTMLDivElement>(0.1);

  return (
    <section id="about" className="bg-beige py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Section header */}
        <div
          ref={textRef}
          className={`fade-in ${textVisible ? "visible" : ""} max-w-4xl`}
        >
          <span className="text-xs font-semibold tracking-widest text-moss uppercase">
            About the Conference
          </span>
          <h2 className="font-playfair text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mt-3 mb-6 leading-tight">
            Celebrating 75 Years of Earth Science Excellence
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left: Text content */}
          <div
            className={`fade-in ${textVisible ? "visible" : ""} space-y-5 text-foreground/80 leading-relaxed`}
            style={{ transitionDelay: "0.1s" }}
          >
            <p className="text-base sm:text-lg">
              The Department of Geology &amp; Geophysics, IIT Kharagpur, proudly
              commemorates its{" "}
              <strong className="text-foreground">Platinum Jubilee</strong> — 75
              years of pioneering research, education, and service to the earth
              sciences community. On this momentous occasion, we invite
              scholars, researchers, and practitioners from across the globe to
              participate in the{" "}
              <em>Platinum Jubilee International Conference</em>.
            </p>
            <p>
              The conference, themed{" "}
              <strong className="text-moss">
                "Science for the Sustainable Earth"
              </strong>
              , brings together leading experts to deliberate on the most
              pressing challenges facing our planet — from critical mineral
              exploration and geohazard mitigation to climate-geoscience
              interfaces and sustainable resource management. The three-day
              event will feature plenary addresses by eminent scientists,
              invited lectures, contributory paper presentations, and poster
              sessions covering the entire breadth of earth sciences.
            </p>
            <p>
              IIT Kharagpur has consistently remained at the forefront of
              geoscientific research in India. This conference exemplifies our
              commitment to fostering international academic collaboration and
              driving innovative, solution-oriented research for sustainable
              development.
            </p>

            {/* Focus areas */}
            <div className="pt-4">
              <h3 className="font-playfair text-xl font-semibold text-foreground mb-4">
                Key Focus Areas
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {FOCUS_AREAS.map((area) => (
                  <li key={area} className="flex items-start gap-2.5 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-moss flex-shrink-0 mt-0.5" />
                    <span>{area}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right: Image card */}
          <div
            ref={imgRef}
            className={`fade-in ${imgVisible ? "visible" : ""}`}
            style={{ transitionDelay: "0.2s" }}
          >
            <div className="rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover transition-shadow duration-300">
              <img
                src="/assets/generated/iit-kgp-campus.dim_600x400.jpg"
                alt="IIT Kharagpur campus — Department of Geology and Geophysics"
                className="w-full h-64 sm:h-80 object-cover"
              />
              <div className="bg-white p-5">
                <p className="font-playfair text-lg font-semibold text-foreground">
                  IIT Kharagpur
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  Department of Geology &amp; Geophysics · West Bengal, India
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {["Est. 1951", "NIRF Rank #1", "75 Years of Excellence"].map(
                    (tag) => (
                      <span
                        key={tag}
                        className="text-xs px-2.5 py-1 rounded-full bg-beige border border-moss/20 text-moss font-medium"
                      >
                        {tag}
                      </span>
                    ),
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
