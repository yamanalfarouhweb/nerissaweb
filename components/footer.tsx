import { Instagram, Twitter, Mail, Youtube } from "lucide-react"

/* 
  ===== EDIT SOCIAL LINKS HERE =====
  Update the href values with actual social media URLs
*/
const socialLinks = [
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Youtube, href: "#", label: "YouTube" },
  { icon: Mail, href: "mailto:nerissa@example.com", label: "Email" }
]

export default function Footer() {
  return (
    <footer className="relative py-20 px-6 bg-film-dark border-t border-film-gold/10">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Logo / Name */}
          <div className="text-center md:text-left">
            <h3 className="font-serif text-2xl text-film-cream">
              Nerissa Eryn
            </h3>
            <p className="text-film-cream/50 text-sm mt-1">
              Filmmaker | Visual Storyteller
            </p>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-6">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                aria-label={link.label}
                className="text-film-cream/50 hover:text-film-gold transition-colors duration-300"
              >
                <link.icon className="w-5 h-5" />
              </a>
            ))}
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 pt-8 border-t border-film-gold/10 text-center">
          <p className="text-film-cream/40 text-sm">
            © {new Date().getFullYear()} Nerissa Eryn. All rights reserved.
          </p>
          <p className="text-film-cream/30 text-xs mt-2">
            Crafted with passion for the art of cinema.
          </p>
        </div>
      </div>
    </footer>
  )
}
