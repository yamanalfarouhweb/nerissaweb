import { Mail } from "lucide-react"

export default function Footer() {
  return (
    <footer className="relative py-20 px-6 bg-film-dark border-t border-yellow-500/20">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Logo / Name */}
          <div className="text-center md:text-left">
            <h3 className="font-serif text-2xl text-film-cream">
              Nerissa Gladstone
            </h3>
            <p className="text-film-cream/50 text-sm mt-1">
              Screenwriter
            </p>
          </div>

          {/* Contact via Email */}
          <a
            href="mailto:nerissa.gladstone@example.com"
            className="group flex items-center gap-3 px-6 py-3 bg-transparent border-2 border-film-dark text-film-dark hover:bg-yellow-500 hover:border-yellow-500 hover:text-film-dark transition-all duration-300 rounded-none"
            style={{ backgroundColor: 'transparent' }}
          >
            <Mail className="w-5 h-5" />
            <span className="text-film-cream group-hover:text-film-dark font-medium tracking-wide">
              Contact via Email
            </span>
          </a>
        </div>

        {/* Copyright */}
        <div className="mt-12 pt-8 border-t border-yellow-500/20 text-center">
          <p className="text-film-cream/40 text-sm">
            © {new Date().getFullYear()} Nerissa Gladstone. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
