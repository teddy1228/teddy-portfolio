import { Code2, Headset, Users, Lightbulb } from "lucide-react";


const highlights = [
  {
    icon: Code2,
    title: "Clean Code",
    description:
      "Writing maintainable, scalable code that stands the test of time.",
  },
{
  icon: Headset, 
  title: "Technical Support",
  description:
    "Providing reliable end-user support, troubleshooting issues, and resolving technical problems efficiently.",
},

  {
    icon: Users,
    title: "Collaboration",
    description:
      "Working closely with teams to bring ideas to life.",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    description:
      "Staying ahead with the latest technologies and best practices.",
  },
];





export const About = () => {
    return <section id="about" className="py-32 relative overflow-hidden">
        <div className="container mx-auto px-6 relative z-10">
           <div className="grid lg:grid-cols-2 gap-16 items-center">

        {/* {Left Column} */}
        <div className="space-y-8">
            <div >
<span className="text-sm font-medium tracking-wider uppercase">About Me</span>
        </div>

        <h2 className="text-4xl md:text-5xl font-bold leading-tight">
            Hi, I’m Teddy 👋
        </h2>
        <div className="space-y-5">
            <p>
I’m a recent Master of Information Technology graduate from the University of Waikato,
</p>

<p>
  I have hands-on experience in web development using React, JavaScript, HTML, and CSS,
alongside practical IT support skills including Windows and macOS troubleshooting,
Microsoft 365 user support, basic networking, and cloud platform fundamentals.
</p>

<div className="glass rounded-2xl p-6 glow-border">
  <p className="text-lg font-medium italic text-foreground">
    "I bring a calm, can-do attitude to my work and enjoy learning through hands-on problem
solving. I’m now looking to grow my IT career in a supportive team environment where I
can continue learning, contribute to meaningful projects, and deliver reliable user
support and technical solutions."
  </p>
</div>


        </div>
        </div>
        {/* {Right Column} */}
        <div className="grid sm:grid-cols-2 gap-6">
            {highlights.map((highlight, idx) => (
                <div key={idx} className="glass p-5 rounded-2xl">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 hover:bg-primary/20 ">
                        <highlight.icon className="w-6 h-6 text-primary" />
                        </div>
                        <h3 className="text-lg font-semibold mb-2">{highlight.title}</h3>
                        <p className="text-sm text-muted-foreground">{highlight.description}</p>
                    </div>
                 ))}
        </div>
            </div> 
        </div>
    </section>;
}