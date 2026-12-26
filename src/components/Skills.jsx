
import {
  Code2,
  Monitor,
  Server,
  Database,
  Smartphone,
  Wrench,
} from 'lucide-react'

const skillGroups = [
  {
    title: 'Programming Languages',
    description: 'Languages I use to build software applications.',
    icon: Code2,
    color: 'text-blue-400',
    skills: ['Java', 'C#', 'JavaScript', 'Dart'],
  },
  {
    title: 'Frontend Development',
    description: 'Technologies for creating modern user interfaces.',
    icon: Monitor,
    color: 'text-purple-400',
    skills: ['React', 'HTML5', 'CSS3', 'Tailwind CSS'],
  },
  {
    title: 'Backend Development',
    description: 'Tools for building application logic and APIs.',
    icon: Server,
    color: 'text-cyan-400',
    skills: ['Node.js', 'Express', 'REST APIs'],
  },
    {
    title: 'Databases',
    description: 'Working with relational, local and cloud databases.',
    icon: Database,
    color: 'text-green-400',
    skills: ['MySQL', 'SQL Server', 'SQLite', 'Firebase'],
    },
  {
    title: 'Desktop & Mobile',
    description: 'Frameworks and technologies for application development.',
    icon: Smartphone,
    color: 'text-pink-400',
    skills: ['Java Swing', 'JavaFX', 'Flutter'],
  },
  {
    title: 'Tools & Platforms',
    description: 'Tools I use during development and testing.',
    icon: Wrench,
    color: 'text-orange-400',
    skills: [
      'Git',
      'GitHub',
      'VS Code',
      'NetBeans',
      'IntelliJ IDEA',
      'Postman',
    ],
  },
]

const Skills = () => {
  return (
    <section
      id="skills"
      className="relative overflow-hidden bg-[#101625] px-6 py-24"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-blue-600/10 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-10 h-80 w-80 rounded-full bg-purple-600/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">

        {/* Section heading */}
        <div className="mb-14 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-blue-400">
            My Technical Expertise
          </p>

          <h2 className="text-4xl font-bold text-white sm:text-5xl">
            Skills & <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">Technologies.</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-7 text-slate-400">
            Technologies and tools I use to develop web, desktop and
            mobile applications.
          </p>

          <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-gradient-to-r from-blue-500 to-purple-500" />
        </div>

        {/* Skill cards */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

          {skillGroups.map((group) => {
            const Icon = group.icon

            return (
              <div
                key={group.title}
                className="group rounded-2xl border border-white/10 bg-[#080B14]/70 p-6 transition duration-300 hover:-translate-y-1 hover:border-blue-500/40"
              >
                <div className="mb-6 flex items-center justify-between">
                  <div className={`flex h-12 w-12 items-center justify-center rounded-xl bg-white/5 ${group.color}`}>
                    <Icon size={25} />
                  </div>

                  <span className="font-mono text-xs text-slate-500">
                    {String(skillGroups.indexOf(group) + 1).padStart(2, '0')}
                  </span>
                </div>

                <h3 className="mb-2 text-xl font-semibold text-white">
                  {group.title}
                </h3>

                <p className="mb-6 min-h-12 text-sm leading-6 text-slate-400">
                  {group.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs font-medium text-slate-300 transition hover:border-blue-400/40 hover:text-white"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )
          })}

        </div>
      </div>
    </section>
  )
}

export default Skills
