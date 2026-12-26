import { useState } from 'react'
import { Download, ArrowUpRight } from 'lucide-react'

const techStack = ['React', 'Node.js', 'Express', 'MySQL', 'Java', 'Flutter']

const socials = [
  {
    name: 'GitHub',
    href: 'https://github.com/MohSamhan',
    path: 'M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.54v-2.1c-3.1.67-3.76-1.32-3.76-1.32-.5-1.28-1.23-1.62-1.23-1.62-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15.99 1.7 2.59 1.21 3.22.93.1-.72.39-1.21.7-1.49-2.47-.28-5.06-1.24-5.06-5.5 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.12-1.45 3.05-1.15 3.05-1.15.61 1.54.23 2.68.11 2.96.72.78 1.15 1.78 1.15 3.01 0 4.27-2.6 5.22-5.08 5.49.4.35.75 1.02.75 2.06v3.07c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z',
  },
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/in/mohamed-samhan-sam/',
    path: 'M20.45 2H3.55C2.69 2 2 2.68 2 3.53v16.94c0 .85.69 1.53 1.55 1.53h16.9c.86 0 1.55-.68 1.55-1.53V3.53c0-.85-.69-1.53-1.55-1.53ZM8.12 18.45H5.18V9h2.94v9.45ZM6.65 7.71a1.7 1.7 0 1 1 0-3.4 1.7 1.7 0 0 1 0 3.4Zm12.05 10.74h-2.93v-4.6c0-1.1-.02-2.51-1.53-2.51-1.54 0-1.78 1.2-1.78 2.43v4.68H9.53V9h2.82v1.29h.04c.39-.74 1.35-1.53 2.78-1.53 2.97 0 3.53 1.96 3.53 4.51v5.18Z',
  },
]

const Hero = () => {
  const [photoMissing, setPhotoMissing] = useState(false)

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-[#080B14] px-6 pt-24"
    >
      {/* Grid and glow background */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-blue-600/15 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-10 h-96 w-96 rounded-full bg-purple-600/15 blur-[120px]" />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-16 py-16 lg:grid-cols-[1.3fr_1fr]">
        {/* Introduction */}
        <div className="hero-fade text-center lg:text-left">
          <div className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-300">
            <span className="relative flex h-2 w-2">
              <span className="absolute h-full w-full rounded-full bg-green-400 opacity-75 motion-safe:animate-ping" />
              <span className="relative h-2 w-2 rounded-full bg-green-400" />
            </span>
            Open to internship and trainee roles
          </div>

          <h1 className="mt-7 text-4xl font-bold tracking-tight text-white sm:text-6xl">
            Hi, I’m{' '}
            <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              M.S.M. SAMHAN
            </span>
          </h1>

          <h2 className="mt-5 text-xl font-medium text-slate-200 sm:text-2xl">
            Software Engineering Undergraduate and Full-Stack Developer
          </h2>

          <p className="mx-auto mt-5 max-w-xl leading-8 text-slate-400 lg:mx-0">
            I build web, desktop and mobile applications, and bring hands-on
            IT support experience to understanding how people really use
            business software.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4 lg:justify-start">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-3.5 font-semibold text-white shadow-lg shadow-blue-600/25 transition hover:-translate-y-0.5 hover:shadow-purple-600/40"
            >
              View My Projects
              <ArrowUpRight size={18} className="transition group-hover:translate-x-1 group-hover:-translate-y-1" />
            </a>
            <a
              href="/cv/Samhan-CV.pdf"
              download
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-3.5 font-semibold text-white transition hover:-translate-y-0.5 hover:border-blue-400"
            >
              <Download size={18} />
              Download CV
            </a>
          </div>

          <div className="mt-8 flex justify-center gap-3 lg:justify-start">
            {socials.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${social.name} profile`}
                className="rounded-lg border border-white/10 p-3 text-slate-400 transition hover:border-blue-400 hover:text-white"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d={social.path} />
                </svg>
              </a>
            ))}
          </div>
        </div>

        {/* Photo and tech stack */}
        <div className="hero-fade flex flex-col items-center">
          <div className="rounded-[2rem] bg-gradient-to-br from-blue-500 to-purple-600 p-[2px] shadow-2xl shadow-blue-500/20">
            <div className="flex h-80 w-64 items-center justify-center overflow-hidden rounded-[1.9rem] bg-[#101625] sm:h-96 sm:w-80">
              {photoMissing ? (
                <span className="text-6xl font-bold text-white">SM</span>
              ) : (
                <img
                  src="/images/Profile.jpeg"
                  alt="M.S.M. SAMHAN"
                  onError={() => setPhotoMissing(true)}
                  className="h-full w-full object-cover"
                />
              )}
            </div>
          </div>

          <ul className="mt-7 flex max-w-sm flex-wrap justify-center gap-2">
            {techStack.map((tech) => (
              <li key={tech} className="rounded-full border border-white/10 bg-[#141C2E] px-3 py-1.5 font-mono text-xs text-slate-300">
                {tech}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

export default Hero
