
const aboutDetails = [
  {
    number: '01',
    title: 'Education',
    subtitle: 'Kingston University, UK',
    description:
      'Currently following a BSc (Hons) Computing Science in Software Engineering through ESOFT Metro Campus.',
    color: 'text-blue-400',
  },
  {
    number: '02',
    title: 'IT Experience',
    subtitle: 'Technical Support',
    description:
      'Experience in IT support, hardware and software troubleshooting, printer maintenance and networking.',
    color: 'text-purple-400',
  },
  {
    number: '03',
    title: 'Development',
    subtitle: 'Web, Desktop & Mobile',
    description:
      'Interested in developing practical applications using modern programming languages and technologies.',
    color: 'text-cyan-400',
  },
  {
    number: '04',
    title: 'Career Goal',
    subtitle: 'Software Engineering',
    description:
      'Looking for an opportunity to contribute to real projects, learn from experienced developers and grow professionally.',
    color: 'text-pink-400',
  },
]

const About = () => {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#080B14] px-6 py-24"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-blue-600/10 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-10 h-80 w-80 rounded-full bg-purple-600/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">

        {/* Section heading */}
        <div className="mb-16">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-blue-400">
            Discover my background
          </p>

          <h2 className="text-4xl font-bold text-white sm:text-5xl">
            About <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">Me.</span>
          </h2>

          <div className="mt-5 h-1 w-20 rounded-full bg-gradient-to-r from-blue-500 to-purple-500" />
        </div>

        <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">

          {/* Introduction */}
          <div>
            <div className="mb-7 border-l-2 border-blue-500 pl-5">
              <h3 className="text-2xl font-semibold leading-relaxed text-white sm:text-3xl">
                Turning ideas into
                <span className="block bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                  practical software solutions.
                </span>
              </h3>
            </div>

            <p className="mb-5 text-base leading-8 text-slate-400">
              I am a Software Engineering undergraduate with a
              background in Computer and System Development.
              I enjoy creating applications that solve practical
              problems and make everyday work easier.
            </p>

            <p className="mb-5 text-base leading-8 text-slate-400">
              My previous IT experience has helped me develop
              practical knowledge of computer hardware, software
              troubleshooting, technical support and networking.
              Alongside this, I have been developing my skills in
              web, desktop and mobile application development.
            </p>

            <p className="text-base leading-8 text-slate-400">
              I am currently following my BSc (Hons) Computing
              Science in Software Engineering at Kingston University,
              UK, through ESOFT Metro Campus. My goal is to continue
              learning and build a career in software engineering.
            </p>

            {/* Small highlight */}
            <div className="mt-9 flex items-center gap-4 rounded-xl border border-white/10 bg-white/[0.03] p-5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-blue-500/10 text-xl text-blue-400">
                &lt;/&gt;
              </div>

              <div>
                <h4 className="font-semibold text-white">
                  Always Learning, Always Building
                </h4>
                <p className="mt-1 text-sm text-slate-400">
                  Improving my skills through practical development.
                </p>
              </div>
            </div>
          </div>

          {/* Professional highlights */}
          <div className="grid gap-4 sm:grid-cols-2">

            {aboutDetails.map((item) => (
              <div
                key={item.number}
                className="group rounded-2xl border border-white/10 bg-[#101625] p-6 transition duration-300 hover:-translate-y-1 hover:border-blue-500/40 hover:bg-[#141C2E]"
              >
                <div className="mb-7 flex items-center justify-between">
                  <span className={`font-mono text-sm font-semibold ${item.color}`}>
                    {item.number}
                  </span>

                  <span className="h-px w-12 bg-white/20 transition group-hover:w-20 group-hover:bg-blue-400" />
                </div>

                <h4 className="mb-2 text-xl font-semibold text-white">
                  {item.title}
                </h4>

                <p className={`mb-4 text-sm font-medium ${item.color}`}>
                  {item.subtitle}
                </p>

                <p className="text-sm leading-7 text-slate-400">
                  {item.description}
                </p>
              </div>
            ))}

          </div>
        </div>
      </div>
    </section>
  )
}

export default About
