const experiences = [
  {
    role: 'IT Support Technician / Software & Hardware Specialist',
    company: 'UCC Power International Holding',
    location: 'Riyadh, Saudi Arabia',
    period: 'November 2024 – January 2026',
    description:
      'Provided IT support and handled hardware, software and technical troubleshooting to support daily business operations.',
  },
  {
    role: 'IT Support & Systems Assistant',
    company: 'InforTech Solution',
    location: 'Negombo, Sri Lanka',
    period: 'August 2023 – October 2024',
    description:
      'Assisted with IT support, system maintenance, software troubleshooting and computer-related technical issues.',
  },
  {
    role: 'Computer Operator',
    company: 'DIGI Bytes Computer',
    location: 'Chilaw, Sri Lanka',
    period: 'February 2019 – March 2021',
    description:
      'Handled computer operations and assisted with day-to-day computer and software-related tasks.',
  },
]

const Experience = () => {
  return (
    <section
      id="experience"
      className="relative overflow-hidden bg-[#101625] px-6 py-24"
    >
      <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-blue-600/10 blur-[120px]" />

      <div className="relative mx-auto max-w-5xl">
        <div className="mb-16 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-blue-400">
            My Professional Journey
          </p>

          <h2 className="text-4xl font-bold text-white sm:text-5xl">
            Work <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">Experience.</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-7 text-slate-400">
            My professional experience in IT support, technical services
            and computer operations.
          </p>

          <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-gradient-to-r from-blue-500 to-purple-500" />
        </div>

        <div className="relative space-y-7 border-l border-blue-500/30 pl-7 sm:pl-10">
          {experiences.map((experience, index) => (
            <div
              key={experience.company}
              className="relative rounded-2xl border border-white/10 bg-[#080B14]/70 p-6 transition duration-300 hover:-translate-y-1 hover:border-blue-500/40 sm:p-8"
            >
              <div className="absolute -left-[35px] top-8 h-4 w-4 rounded-full border-4 border-[#101625] bg-blue-400 sm:-left-[47px]" />

              <p className="mb-3 font-mono text-xs font-semibold text-blue-400">
                {experience.period}
              </p>

              <h3 className="mb-2 text-xl font-bold text-white sm:text-2xl">
                {experience.role}
              </h3>

              <p className="font-medium text-purple-400">
                {experience.company}
              </p>

              <p className="mt-1 text-sm text-slate-500">
                {experience.location}
              </p>

              <p className="mt-5 text-sm leading-7 text-slate-400">
                {experience.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Experience