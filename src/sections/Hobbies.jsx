import { Coffee } from "lucide-react";
import { Mountain } from "lucide-react";
import { Waves } from "lucide-react";
import { Plane } from "lucide-react";
import JourneyMap from "../assets/journeymap.svg";

const hobbies = [
  {
    title: "Coffee",
    icon: Coffee,
  },
  {
    title: "Hiking",
    icon: Mountain,
  },
  {
    title: "Swimming",
    icon: Waves,
  },
  {
    title: "Travel",
    icon: Plane,
  },
];



export const Hobbies = () => {
    return <section id="hobbies" className="py-32 relative overflow-hidden">
        <div className="container mx-auto px-6 relative z-10">
            {/* Section Header */}
            <div className="text-center mx-auto max-w-3xl mb-16">
                <span className="text-sm font-medium tracking-wider uppercase">
                    Hobbies & Interests
                </span>
                <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6">
                    What I Love to Do
                </h2>
            </div>

          {/* Hobbies Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {hobbies.map((hobby, idx) => (
              <div
                key={idx}
                className="flex flex-col items-center space-y-4 glass rounded-2xl p-6"
              >
                <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center mb-4 hover:bg-primary/20 ">
                  <hobby.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-lg font-semibold">{hobby.title}</h3>
              </div>
            ))}
           
          </div>
        {/* Travel Map */}
<div className="mt-20 flex justify-center">
  <div className="rounded-2xl p-6 max-w-4xl w-full">
    <img
      src={JourneyMap}
      alt="Travel from China to New Zealand"
      className="w-full h-auto object-contain rounded-xl"
    />
  </div>
</div>
        </div>
        </section>
}