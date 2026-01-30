import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/Button";
import maori from "../assets/maori.png";
import SurveyPro from "../assets/surveypro.png";




const projects = [
  {
    title: "Te Reo Maori Board GamePrototype Dev't Extension",
    description:
      "A Mobile Board Game supporting Māori language learning.",
    image: maori,
    tag: ["Figma", "Agile", "Brainstorming", "Prototyping"],
    link: "#",
    github: "#",
  },


{
    title: "Survey Pro",
    description:
      "A full stack online survey platform for creating questionnaires, managing templates, sharing surveys (link or QR code), and exporting results for analysis (Excel and charts).",
    image: SurveyPro, 
    tag: [
      "Vue.js",
      "Spring Boot",
      "MySQL",
    ],
    link: "#",
    github: "#",
  },
];


export const Projects = () => {
  return (
    <section id="projects" className="py-20 relative overflow-hidden">
      {/* Section Header */}
      <div className="text-center mx-auto max-w-3xl mb-16">
        <span className="text-sm font-medium tracking-wider uppercase">
          Featured Work
        </span>
        <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6">
          My Projects
        </h2>
        <p className="text-muted-foreground">
          Here are some of my recent projects that showcase my skills and passion
          for creating impactful digital experiences.
        </p>
      </div>

      {/* Projects Grid */}
      <div className="max-w-5xl mx-auto grid grid-cols-1 gap-12">
        {projects.map((project, idx) => (
          <div
            key={idx}
            className="group glass rounded-2xl overflow-hidden"
          >
            {/* Image */}
            <div className="relative overflow-hidden aspect-video bg-black/10">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-contain"
              />
            </div>

            {/* Content */}
            <div className="p-6 space-y-4">
              <div className="flex items-start justify-between">
                <h3 className="text-xl font-semibold">
                  {project.title}
                </h3>
                
              </div>

              <p className="text-sm text-muted-foreground">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {project.tag.map((tag, idx) => (
                  <span key={idx} className="px-4 py-1.5 rounded-full bg-surface text-xs font-medium border border-border/50 text-muted-foreground">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}

        {/* {View All CTA} */}
     <div className="text-center mt-12">
  <a
    href="https://github.com/teddy1228"
    target="_blank"
    rel="noopener noreferrer"
    className="inline-block"
  >
    <Button>
      View All Projects
      <ArrowUpRight className="w-5 h-5" />
    </Button>
  </a>
</div>

      </div>
    </section>
  );
};
