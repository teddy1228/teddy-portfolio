import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/Button";


const projects = [
  {
    title: "Fintech Dashboard",
    description:
      "A comprehensive financial analytics platform with real-time data visualization.",
    image: "/",
    tag: ["React, D3.js, Node.js"],
    link: "#",
    github: "#",
  },
];


export const Projects = () => {
  return (
    <section id="projects" className="py-32 relative overflow-hidden">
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
      <div className="grid md:grid-cols-2 gap-8">
        {projects.map((project, idx) => (
          <div
            key={idx}
            className="group glass rounded-2xl overflow-hidden"
          >
            {/* Image */}
            <div className="relative overflow-hidden aspect-video">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Content */}
            <div className="p-6 space-y-4">
              <div className="flex items-start justify-between">
                <h3 className="text-xl font-semibold">
                  {project.title}
                </h3>
                <ArrowUpRight className="w-5 h-5 text-muted-foreground" />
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
            <Button >      
              View All Projects
              <ArrowUpRight className="w-5 h-5" />
            </Button>
        </div>
      </div>
    </section>
  );
};
