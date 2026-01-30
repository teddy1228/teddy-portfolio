

import { Mail, MapPin, Github, Linkedin } from "lucide-react";

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "teddyhuangnz@gmail.com",
    href: "mailto:teddyhuangnz@gmail.com",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Hamilton, New Zealand",
    href: "#",
  },
  {
    icon: Github,
    label: "GitHub",
    value: "github.com/teddy1228",
    href: "https://github.com/teddy1228",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "linkedin.com/in/teddy-huang",
    href: "https://www.linkedin.com/in/teddy-huang",
  },
];




export const Contact = () => {
    return <section id="contact" className="py-32 relative overflow-hidden">
        <div className="container mx-auto px-6 relative z-10">
            {/* Section Header */}
            <div className="text-center mx-auto max-w-3xl mb-16">
                <span className="text-2xl font-medium tracking-wider uppercase">
                    Get in Touch
                </span>
            </div>

          {/* Contact Info */}
          <div className="max-w-5xl mx-auto px-6">
  <div className="glass rounded-3xl p-8">
    <h3 className="text-xl font-semibold mb-6">
      Contact Information
    </h3>

    <div className="space-y-4">
      {contactInfo.map((item, i) => (
        <a
          key={i}
          href={item.href}
          className="flex items-center gap-4 p-4 rounded-xl"
        >
          <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
            <item.icon className="w-5 h-5 text-primary" />
          </div>

          <div>
            <div className="text-sm text-muted-foreground">
              {item.label}
            </div>
            <div className="font-medium">
              {item.value}
            </div>
          </div>
        </a>
      ))}
    </div>
  </div>
</div>

        
            </div>
            </section>;
}