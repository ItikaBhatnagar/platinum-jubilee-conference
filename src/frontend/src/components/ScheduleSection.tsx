import { Clock, Star } from "lucide-react";
import { useScrollAnimation } from "../hooks/useScrollAnimation";

const SCHEDULE = [
  {
    day: "Day 1",
    date: "November 2, 2026",
    color: "#4CAF85",
    events: [
      {
        time: "09:00 AM",
        title: "Inauguration Ceremony",
        desc: "Lamp lighting, welcome address, and inaugural keynote by distinguished guest",
      },
      {
        time: "11:00 AM",
        title: "Plenary Session I",
        desc: "Invited plenary talks by leading international earth scientists",
      },
      {
        time: "02:00 PM",
        title: "Technical Session I",
        desc: "Contributory paper presentations — Solid Earth Sciences & Tectonics",
      },
      {
        time: "04:30 PM",
        title: "Poster Session I",
        desc: "Interactive poster presentation and networking with authors",
      },
    ],
  },
  {
    day: "Day 2",
    date: "November 3, 2026",
    color: "#5B9BD5",
    events: [
      {
        time: "09:00 AM",
        title: "Keynote Lectures",
        desc: "Thematic keynote addresses on Environmental Geosciences and Energy Resources",
      },
      {
        time: "11:00 AM",
        title: "Technical Session II",
        desc: "Oral presentations — Environmental Geosciences & Geohazards",
      },
      {
        time: "02:30 PM",
        title: "Technical Session III",
        desc: "Oral presentations — Energy Resources & Exploration",
      },
      {
        time: "04:30 PM",
        title: "Poster Session II",
        desc: "Interactive poster presentation on Sustainable Geosciences",
      },
    ],
  },
  {
    day: "Day 3",
    date: "November 4, 2026",
    color: "#E8A838",
    events: [
      {
        time: "09:00 AM",
        title: "Technical Session IV",
        desc: "Oral presentations — Geophysical Imaging & Modelling",
      },
      {
        time: "11:30 AM",
        title: "Panel Discussion",
        desc: "Interactive discussion on future directions in earth sciences education & research",
      },
      {
        time: "02:00 PM",
        title: "Valedictory Session",
        desc: "Best paper and poster awards, closing remarks",
      },
      {
        time: "04:00 PM",
        title: "Closing Ceremony",
        desc: "Formal conclusion, group photograph, and vote of thanks",
      },
    ],
  },
];

export default function ScheduleSection() {
  const { ref, isVisible } = useScrollAnimation<HTMLDivElement>();

  return (
    <section id="schedule" className="bg-navy-bg py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Header */}
        <div
          ref={ref}
          className={`fade-in ${isVisible ? "visible" : ""} text-center mb-16`}
        >
          <span className="text-xs font-semibold tracking-widest text-gold uppercase">
            Conference Programme
          </span>
          <h2 className="font-playfair text-3xl sm:text-4xl lg:text-5xl font-bold text-offwhite mt-3 mb-4">
            Three Days of Discovery
          </h2>
          <p className="text-offwhite/60 max-w-xl mx-auto">
            A carefully curated programme spanning inaugural ceremonies, plenary
            talks, technical sessions, and interactive poster exhibitions.
          </p>
        </div>

        {/* Timeline connector (desktop) */}
        <div className="hidden lg:flex items-center justify-between mb-10 px-10">
          {SCHEDULE.map((day, idx) => (
            <div key={day.day} className="flex items-center flex-1">
              <div className="flex flex-col items-center">
                <div
                  className="w-14 h-14 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg"
                  style={{ backgroundColor: day.color }}
                >
                  <Star className="w-5 h-5" />
                </div>
                <span className="text-offwhite font-semibold mt-2 text-sm font-playfair">
                  {day.day}
                </span>
                <span className="text-offwhite/50 text-xs mt-0.5">
                  {day.date}
                </span>
              </div>
              {idx < SCHEDULE.length - 1 && (
                <div
                  className="flex-1 h-px mx-4"
                  style={{ backgroundColor: `${day.color}40` }}
                />
              )}
            </div>
          ))}
        </div>

        {/* Day cards */}
        <div className="grid lg:grid-cols-3 gap-6">
          {SCHEDULE.map((day, dayIdx) => (
            <div
              key={day.day}
              className={`fade-in ${isVisible ? "visible" : ""} rounded-2xl overflow-hidden`}
              style={{
                transitionDelay: `${dayIdx * 0.15}s`,
                backgroundColor: "oklch(var(--navy-bg) / 0.8)",
                border: `1px solid ${day.color}30`,
              }}
            >
              {/* Card header */}
              <div
                className="px-5 py-4 flex items-center justify-between"
                style={{
                  borderBottom: `1px solid ${day.color}30`,
                  backgroundColor: `${day.color}15`,
                }}
              >
                <div>
                  <span
                    className="text-xs font-bold uppercase tracking-widest"
                    style={{ color: day.color }}
                  >
                    {day.day}
                  </span>
                  <p className="text-offwhite font-playfair font-semibold mt-0.5">
                    {day.date}
                  </p>
                </div>
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: `${day.color}25` }}
                >
                  <Star className="w-4 h-4" style={{ color: day.color }} />
                </div>
              </div>

              {/* Events */}
              <div className="p-4 space-y-3">
                {day.events.map((event, eIdx) => (
                  <div
                    key={event.title}
                    className="flex gap-3 p-3 rounded-lg"
                    style={{ backgroundColor: "oklch(1 0 0 / 0.04)" }}
                    data-ocid={`schedule.day${dayIdx + 1}.item.${eIdx + 1}`}
                  >
                    <div className="pt-0.5 flex-shrink-0">
                      <Clock
                        className="w-3.5 h-3.5"
                        style={{ color: day.color }}
                      />
                    </div>
                    <div>
                      <div
                        className="text-xs font-medium mb-0.5"
                        style={{ color: `${day.color}CC` }}
                      >
                        {event.time}
                      </div>
                      <div className="text-offwhite text-sm font-semibold">
                        {event.title}
                      </div>
                      <div className="text-offwhite/50 text-xs mt-0.5 leading-relaxed">
                        {event.desc}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
