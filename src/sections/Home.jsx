import { Button } from "@/components/Button";
import { Download, Github, Linkedin } from "lucide-react";
import profilePhoto from "../assets/Profile-photo.svg";

const skills = [
    "Windows 10/11 ",
  "macOS",
  "Linux",
  "Hardware",
    "Networking",
  "Microsoft 365",
  "AWS",
  "MySQL",
  "JavaScript",
  "HTML",
  "CSS",
];


export const Home = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      <div className="container mx-auto px-6 pt-32 pb-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column */}
          <div className="space-y-8">
            {/* Tagline */}
            <div>
              <span className="inline-flex items-center gap-2 px-4 text-2xl font-semibold rounded-full text-primary">
                IT Support | Web Developer
              </span>
            </div>

            {/* Headline + Intro */}
            <div className="space-y-4">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
                Crafting <span className="text-primary">digital</span>
                <br />
                experiences with
                <br />
                <span className="font-serif italic font-normal text-white">
                  precision.
                </span>
              </h1>

              <p className="text-lg text-muted-foreground max-w-lg">
                Hi, I'm Pedro Machado – a software engineer specializing in
                React, Next.js, and TypeScript. I build scalable, performant web
                applications that users love.
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4">
              <Button size="lg">Contact Me</Button>

              <Button size="lg" variant="outline">
                Download CV
                <Download size={18} />
              </Button>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-4">
              <span className="text-sm text-muted-foreground">Follow Me:</span>

              {[
                { icon: Github, href: "https://github.com/teddy1228" },
                { icon: Linkedin, href: "https://www.linkedin.com/in/teddy-huang/" },
              ].map((social, idx) => (
                <a
                  key={idx}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 rounded-full glass hover:bg-primary/10 hover:text-primary transition-all duration-300"
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Right Column - Profile Image */}
          <div className="relative">
            <div className="relative rounded-3xl p-2">
              <div className="relative max-w-sm md:max-w-md mx-auto">
                <img
                  src={profilePhoto}
                  alt="Profile"
                  className="w-full h-auto object-cover object-top rounded-2xl"
                />
                {/* Floating Badge */}
<div className="absolute -bottom-4 -right-4 glass rounded-xl px-4 py-3">
  <div className="flex items-center gap-3">
    <div className="w-3 h-3 bg-green-500 rounded-full" />
  <span className="text-sm font-medium">Available for work</span>
  </div>
</div>

              </div>
            </div>
          </div>
        </div>
        {/* Skills Bar */}
       
{/* Skills Bar */}
<div className="space-y-3 text-white">
  {/* Line 1 – IT Support Core */}
  <div className="text-sm md:text-base">
    <span className="font-medium mr-4">IT Support:</span>
    {[
      "Windows 10/11",
      "macOS",
      "Linux",
      "Hardware",
      "Networking",
      "Microsoft 365",
    ].map((skill, idx, arr) => (
      <span key={skill}>
        {skill}
        {idx !== arr.length - 1 && " | "}
      </span>
    ))}
  </div>

  {/* Line 2 – Web / Technical Bonus */}
  <div className="text-sm md:text-base">
    <span className="font-medium mr-4">Web Development:</span>
    {[
      "AWS",
      "MySQL",
      "JavaScript",
      "HTML",
      "CSS",
    ].map((skill, idx, arr) => (
      <span key={skill}>
        {skill}
        {idx !== arr.length - 1 && " | "}
      </span>
    ))}
  </div>
</div>



      </div>
    </section>
  );
};
