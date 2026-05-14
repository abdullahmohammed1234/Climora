import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { Github, Linkedin, Mail } from "lucide-react";

export default function Footer() {
  const socialLinks = [
    {
      icon: Github,
      href: "https://github.com/abdullahmohammed1234",
      label: "GitHub",
    },
    {
      icon: Linkedin,
      href: "https://www.linkedin.com/in/abdalla-mohamed-mohamed-elboraei-95bb1b369/",
      label: "LinkedIn",
    },
    {
      icon: Mail,
      href: "mailto:abdullahelboraei@gmail.com",
      label: "Email",
    },
  ];

  return (
    <footer className="border-t border-white/5 bg-[#05070A] py-16 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        
        {/* Left Section */}
        <div className="col-span-1 md:col-span-2 space-y-6">
          <Link
            to="/"
            className="text-2xl font-bold tracking-tighter text-white uppercase"
          >
            CLIMORA{" "}
            <span className="text-[#00F0FF] font-light">
              INTELLIGENCE
            </span>
          </Link>

          <p className="text-white/40 max-w-sm text-sm leading-relaxed">
            The global standard for predictive disaster intelligence.
            Protecting humanity through planetary-scale data and neural climate
            modeling.
          </p>

          {/* Social Icons */}
          <div className="flex gap-4">
            {socialLinks.map(({ icon: Icon, href, label }, i) => (
              <motion.a
                key={i}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.95 }}
                aria-label={label}
                className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/40 hover:text-[#00F0FF] hover:border-[#00F0FF]/50 transition-all duration-300"
              >
                <Icon className="w-5 h-5" />
              </motion.a>
            ))}
          </div>
        </div>

        {/* Navigation */}
        <div>
          <h4 className="text-white font-bold mb-6 text-sm uppercase tracking-widest">
            Platform
          </h4>

          <ul className="space-y-4 text-sm text-white/40">
            <li>
              <a
                href="/dashboard"
                className="hover:text-white transition-colors"
              >
                Commander
              </a>
            </li>

            <li>
              <a
                href="/map"
                className="hover:text-white transition-colors"
              >
                Satellite Grid
              </a>
            </li>

            <li>
              <a
                href="/ai"
                className="hover:text-white transition-colors"
              >
                AI Engine
              </a>
            </li>

            <li>
              <a
                href="/sos"
                className="hover:text-white transition-colors"
              >
                Emergency Protocol
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] text-white/20 uppercase tracking-[0.2em]">
        <div>© 2026 CLIMORA INFRASTRUCTURE GROUP</div>

        <div className="flex gap-8">
          <span>Lat: 40.7128° N</span>
          <span>Long: 74.0060° W</span>
          <span>
            UTC: {new Date().toISOString().slice(11, 19)}
          </span>
        </div>
      </div>
    </footer>
  );
}