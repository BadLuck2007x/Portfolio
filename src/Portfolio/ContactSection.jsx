import { GlowCard } from "../UI/Components/Cards";
import { SectionTitle } from "../UI/Components/Titles";
import { SectionWrapper } from "../UI/Components/Wrappers";
import { CONFIG } from "../Settings/Configure";
import { Briefcase, Github, Linkedin, Mail, MapPin } from "lucide-react";

const ContactSection = () => (
  <SectionWrapper
    id="contact"
    className="rounded-3xl backdrop-blur-sm"
    style={{ backgroundColor: "var(--color-surface)", opacity: 0.9 }}
  >
    <SectionTitle
      title="Let's Work Together"
      subtitle="Get in touch"
      centered
      id="Contact"
    />

    <div className="max-w-4xl mx-auto text-center">
      <p className="text-xl text-gray-400 mb-12 leading-relaxed">
        I'm currently open to new opportunities and interesting projects.
        Whether you have a question or just want to say hi, I'll try my best to
        get back to you!
      </p>

      <div className="grid md:grid-cols-3 gap-8 mb-12">
        <GlowCard
          hoverable={false}
          className="text-center transition-all duration-500 hover:scale-105 hover:rotate-1"
        >
          <Mail
            className="w-8 h-8 mx-auto mb-4 transition-all duration-300"
            style={{ color: "var(--color-primary)" }}
          />
          <h3
            className="text-lg font-semibold mb-2"
            style={{ color: "var(--color-text)" }}
          >
            Email
          </h3>
          <a
            href={`https://mail.google.com/mail/?view=cm&fs=1&to=${CONFIG.personal.email}&su=Hello%20Arpan&body=I%20checked%20your%20portfolio%20and...`}
            target="_blank"
            className="text-gray-400 hover:text-purple-400 transition-all duration-300 hover:scale-105"
          >
            {CONFIG.personal.email}
          </a>
        </GlowCard>

        <GlowCard
          hoverable={false}
          className="text-center transition-all duration-500 hover:scale-105 hover:-rotate-1"
        >
          <MapPin
            className="w-8 h-8 mx-auto mb-4 transition-all duration-300"
            style={{ color: "var(--color-primary)" }}
          />
          <h3
            className="text-lg font-semibold mb-2"
            style={{ color: "var(--color-text)" }}
          >
            Location
          </h3>
          <p
            className="transition-colors duration-300"
            style={{ color: "var(--color-muted)" }}
          >
            {CONFIG.personal.location}
          </p>
        </GlowCard>

        <GlowCard
          hoverable={false}
          className="text-center transition-all duration-500 hover:scale-105 hover:rotate-1"
        >
          <Briefcase
            className="w-8 h-8 mx-auto mb-4 transition-all duration-300"
            style={{ color: "var(--color-primary)" }}
          />
          <h3
            className="text-lg font-semibold mb-2"
            style={{ color: "var(--color-text)" }}
          >
            Availability
          </h3>
          <p
            className="transition-colors duration-300"
            style={{ color: "var(--color-muted)" }}
          >
            Open to opportunities
          </p>
        </GlowCard>
      </div>

      <a
        href={`https://mail.google.com/mail/?view=cm&fs=1&to=${CONFIG.personal.email}&su=Hello%20Arpan&body=I%20checked%20your%20portfolio%20and...`}
        target="_blank"
        className="inline-flex hover:shadow-2xl hover:shadow-purple-500/40 items-center px-8 py-4 text-lg font-bold btn-accent rounded-xl shadow-2xl transition-all duration-500 transform hover:scale-110 hover:-translate-y-2 group"
      >
        <Mail className="w-6 h-6 mr-3 transition-transform duration-300 group-hover:scale-125 group-hover:rotate-12" />
        Send Message
      </a>

      <div className="flex justify-center space-x-6 mt-12">
        {[
          { href: CONFIG.personal.social.github, icon: Github },
          { href: CONFIG.personal.social.linkedin, icon: Linkedin },
          {
            href: `https://mail.google.com/mail/?view=cm&fs=1&to=${CONFIG.personal.social.email}&su=Hello%20Arpan&body=I%20checked%20your%20portfolio%20and...`,
            icon: Mail,
          },
        ].map((social, index) => {
          const Icon = social.icon;
          return (
            <a
              key={index}
              href={social.href}
              target="_blank"
              className="p-3 border border-theme rounded-full text-muted hover:text-on-primary transition-all duration-500 transform hover:scale-125 hover:-translate-y-2 hover:shadow-2xl group"
            >
              <Icon className="w-6 h-6 transition-transform duration-300 group-hover:rotate-12" />
            </a>
          );
        })}
      </div>
    </div>
  </SectionWrapper>
);

export default ContactSection;
