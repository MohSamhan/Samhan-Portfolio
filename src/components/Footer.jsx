import {
  ArrowUp,
  ArrowUpRight,
  Mail,
  MapPin,
  Download,
  Code2,
} from 'lucide-react'

const footerLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
]

const Footer = () => {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#080B14]">

      {/* Background decoration */}
      <div className="pointer-events-none absolute -left-40 top-0 h-80 w-80 rounded-full bg-blue-600/10 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-80 w-80 rounded-full bg-purple-600/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-6 pt-16">

        {/* Main footer */}
        <div className="grid gap-12 border-b border-white/10 pb-14 md:grid-cols-2 lg:grid-cols-4">

          {/* Brand */}
          <div className="lg:col-span-2">
            <a href="#home" className="inline-flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 text-white">
                <Code2 size={25} />
              </div>

              <div>
                <h2 className="text-xl font-bold text-white">
                  M.S.M. <span className="text-blue-400">Samhan</span>
                </h2>
                <p className="text-xs tracking-wider text-slate-500">
                  SOFTWARE ENGINEERING
                </p>
              </div>
            </a>

            <p className="mt-6 max-w-md text-sm leading-7 text-slate-400">
              Software Engineering undergraduate and aspiring
              Full-Stack Developer passionate about building
              practical web, desktop and mobile applications.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="https://github.com/MohSamhan"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-slate-400 transition hover:border-blue-500 hover:text-blue-400"
              >
                <svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor" aria-hidden="true">
                  <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.54v-2.1c-3.1.67-3.76-1.32-3.76-1.32-.5-1.28-1.23-1.62-1.23-1.62-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15.99 1.7 2.59 1.21 3.22.93.1-.72.39-1.21.7-1.49-2.47-.28-5.06-1.24-5.06-5.5 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.12-1.45 3.05-1.15 3.05-1.15.61 1.54.23 2.68.11 2.96.72.78 1.15 1.78 1.15 3.01 0 4.27-2.6 5.22-5.08 5.49.4.35.75 1.02.75 2.06v3.07c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
                </svg>
              </a>

              <a
                href="https://www.linkedin.com/in/mohamed-samhan-sam/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-slate-400 transition hover:border-blue-500 hover:text-blue-400"
              >
                <svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor" aria-hidden="true">
                  <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.35V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0Z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="mb-6 text-lg font-semibold text-white">
              Quick Links
            </h3>

            <ul className="space-y-3">
              {footerLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="inline-flex items-center gap-2 text-sm text-slate-400 transition hover:translate-x-1 hover:text-blue-400"
                  >
                    <ArrowUpRight size={14} />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-6 text-lg font-semibold text-white">
              Contact Information
            </h3>

            <div className="space-y-5">
              <a
                href="mailto:ssamhan8@gmail.com"
                className="flex items-start gap-3 text-sm text-slate-400 transition hover:text-blue-400"
              >
                <Mail size={19} className="mt-0.5 shrink-0 text-blue-400" />
                <span>ssamhan8@gmail.com</span>
              </a>

              <div className="flex items-start gap-3 text-sm text-slate-400">
                <MapPin size={19} className="mt-0.5 shrink-0 text-purple-400" />
                <span>Chilaw, Sri Lanka</span>
              </div>

              <a
                href="/cv/Samhan-CV.pdf"
                download
                className="inline-flex items-center gap-2 rounded-lg border border-blue-500/30 bg-blue-500/10 px-4 py-3 text-sm font-semibold text-blue-400 transition hover:bg-blue-500/20"
              >
                <Download size={17} />
                Download My CV
              </a>
            </div>
          </div>
        </div>

        {/* Bottom footer */}
        <div className="flex flex-col items-center justify-between gap-5 py-7 text-center sm:flex-row sm:text-left">

          <p className="text-sm text-slate-500">
            © {new Date().getFullYear()} M.S.M. Samhan. All rights reserved.
          </p>

          <p className="text-sm text-slate-500">
            Designed & Developed with
            <span className="mx-1 text-red-400">♥</span>
            using React & Tailwind CSS.
          </p>

          <a
            href="#home"
            aria-label="Back to top"
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-slate-400 transition hover:border-blue-500 hover:bg-blue-500/10 hover:text-blue-400"
          >
            <ArrowUp size={18} />
          </a>

        </div>
      </div>
    </footer>
  )
}

export default Footer