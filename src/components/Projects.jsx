
import { ExternalLink, ArrowUpRight } from 'lucide-react'

const projects = [
  {
    title: 'Restaurant POS System',
    category: 'Full-Stack Web Application',
    description:
      'A restaurant point-of-sale system developed to manage restaurant operations using a modern web technology stack.',
    technologies: ['React', 'Node.js', 'Express', 'MySQL', 'Socket.IO'],
    image: '/images/restaurant-pos.png',
    github: 'https://github.com/MohSamhan/Restaurant-POS-System',
    featured: true,
  },
  {
    title: 'Mini POS System',
    category: 'Full-Stack Web Application',
    description:
      'A retail point-of-sale application built with React, Node.js, Express and MySQL.',
    technologies: ['React', 'Node.js', 'Express', 'MySQL'],
    image: '/images/mini-pos.png',
    github: 'https://github.com/MohSamhan/Mini-POS-System',
    featured: true,
  },
  {
    title: 'SmartStudy',
    category: 'Mobile Application',
    description:
      'A student-focused mobile application developed using Flutter and Dart.',
    technologies: ['Flutter', 'Dart'],
    image: '/images/smartstudy.jpeg',
    github: 'https://github.com/MohSamhan/SmartStudy',
  },
  {
    title: 'Jewellery Management System',
    category: 'Desktop Application',
    description:
      'A Java desktop application developed with MySQL and JasperReports.',
    technologies: ['Java', 'MySQL', 'JasperReports'],
    image: '/images/jewellery.jpeg',
    github: 'https://github.com/MohSamhan/Jewellery-Management-System',
  },
  {
    title: 'HealthMate',
    category: 'Android Application',
    description:
      'An Android application developed using Java.',
    technologies: ['Java', 'Android'],
    image: '/images/healthmate.jpeg',
    github: 'https://github.com/MohSamhan/HealthMate',
  },
]

const Projects = () => {
  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-[#080B14] px-6 py-24"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-blue-600/10 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-10 h-80 w-80 rounded-full bg-purple-600/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">

        {/* Section heading */}
        <div className="mb-14 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-blue-400">
            My Recent Work
          </p>

          <h2 className="text-4xl font-bold text-white sm:text-5xl">
            Featured <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">Projects.</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-7 text-slate-400">
            A selection of applications and software projects I have
            worked on using different technologies.
          </p>

          <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-gradient-to-r from-blue-500 to-purple-500" />
        </div>

        {/* Featured projects */}
        <div className="grid gap-7 lg:grid-cols-2">
          {projects.filter((project) => project.featured).map((project) => (
            <div
              key={project.title}
              className="group overflow-hidden rounded-2xl border border-white/10 bg-[#101625] transition duration-300 hover:-translate-y-1 hover:border-blue-500/40"
            >
              <div className="relative h-64 overflow-hidden bg-[#141C2E]">
                <img
                  src={project.image}
                  alt={`${project.title} project preview`}
                  onError={(event) => {
                    event.currentTarget.style.display = 'none'
                  }}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />

                <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-blue-600/30 to-purple-600/30">
                  <span className="rounded-xl border border-white/20 bg-[#080B14]/80 px-5 py-3 font-mono text-sm text-white backdrop-blur">
                    Project Preview
                  </span>
                </div>
              </div>

              <div className="p-7">
                <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-blue-400">
                  {project.category}
                </p>

                <h3 className="mb-3 text-2xl font-bold text-white">
                  {project.title}
                </h3>

                <p className="mb-6 leading-7 text-slate-400">
                  {project.description}
                </p>

                <div className="mb-7 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-semibold text-blue-400 transition hover:text-purple-400"
                >
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                >
                    <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.54v-2.1c-3.1.67-3.76-1.32-3.76-1.32-.5-1.28-1.23-1.62-1.23-1.62-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15.99 1.7 2.59 1.21 3.22.93.1-.72.39-1.21.7-1.49-2.47-.28-5.06-1.24-5.06-5.5 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.12-1.45 3.05-1.15 3.05-1.15.61 1.54.23 2.68.11 2.96.72.78 1.15 1.78 1.15 3.01 0 4.27-2.6 5.22-5.08 5.49.4.35.75 1.02.75 2.06v3.07c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
                </svg>

                View on GitHub
                <ArrowUpRight size={16} />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Other projects */}
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {projects.filter((project) => !project.featured).map((project) => (
            <div
              key={project.title}
              className="group overflow-hidden rounded-2xl border border-white/10 bg-[#101625] transition duration-300 hover:-translate-y-1 hover:border-purple-500/40"
            >
              <div className="relative h-44 overflow-hidden bg-[#141C2E]">
                <img
                  src={project.image}
                  alt={`${project.title} project preview`}
                  onError={(event) => {
                    event.currentTarget.style.display = 'none'
                  }}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />

                <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-purple-600/30 to-blue-600/30">
                  <span className="rounded-lg border border-white/20 bg-[#080B14]/80 px-4 py-2 text-xs text-white backdrop-blur">
                    Project Preview
                  </span>
                </div>
              </div>

              <div className="p-6">
                <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-purple-400">
                  {project.category}
                </p>

                <h3 className="mb-3 text-xl font-bold text-white">
                  {project.title}
                </h3>

                <p className="mb-5 text-sm leading-6 text-slate-400">
                  {project.description}
                </p>

                <div className="mb-6 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1.5 text-xs text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-blue-400 transition hover:text-purple-400"
                >
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="17"
                    height="17"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                >
                    <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.54v-2.1c-3.1.67-3.76-1.32-3.76-1.32-.5-1.28-1.23-1.62-1.23-1.62-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15.99 1.7 2.59 1.21 3.22.93.1-.72.39-1.21.7-1.49-2.47-.28-5.06-1.24-5.06-5.5 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.12-1.45 3.05-1.15 3.05-1.15.61 1.54.23 2.68.11 2.96.72.78 1.15 1.78 1.15 3.01 0 4.27-2.6 5.22-5.08 5.49.4.35.75 1.02.75 2.06v3.07c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
                </svg>

                View on GitHub
                <ExternalLink size={15} />
                </a>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

export default Projects
