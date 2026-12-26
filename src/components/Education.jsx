import { GraduationCap, BookOpen } from 'lucide-react'

const educationDetails = [
  {
    qualification: 'BSc (Hons) Computing Science in Software Engineering',
    institution: 'Kingston University, UK',
    campus: 'ESOFT Metro Campus, Sri Lanka',
    period: 'Currently Following',
    status: 'In Progress',
  },
  {
    qualification: 'BTEC Higher National Diploma in Computer & System Development',
    institution: 'ESOFT Metro Campus',
    campus: 'Sri Lanka',
    period: 'Completed in 2019',
    status: 'Completed',
  },
  {
    qualification: 'Diploma in English, Business & Technology',
    institution: 'International Campus',
    campus: 'Sri Lanka',
    period: 'Completed in 2015',
    status: 'Completed',
  },
]

const Education = () => {
  return (
    <section
      id="education"
      className="relative overflow-hidden bg-[#080B14] px-6 py-24"
    >
      <div className="pointer-events-none absolute -right-40 top-20 h-80 w-80 rounded-full bg-purple-600/10 blur-[120px]" />

      <div className="relative mx-auto max-w-5xl">
        <div className="mb-14 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-blue-400">
            Academic Background
          </p>

          <h2 className="text-4xl font-bold text-white sm:text-5xl">
            My <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">Education.</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-7 text-slate-400">
            My academic qualifications and ongoing studies in computing
            and software engineering.
          </p>

          <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-gradient-to-r from-blue-500 to-purple-500" />
        </div>

        <div className="space-y-5">
          {educationDetails.map((education, index) => {
            const Icon = index === 0 ? GraduationCap : BookOpen

            return (
              <div
                key={education.qualification}
                className="group flex flex-col gap-5 rounded-2xl border border-white/10 bg-[#101625] p-6 transition duration-300 hover:-translate-y-1 hover:border-blue-500/40 sm:flex-row sm:items-center sm:p-8"
              >
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400">
                  <Icon size={28} />
                </div>

                <div className="flex-1">
                  <h3 className="text-lg font-bold leading-7 text-white sm:text-xl">
                    {education.qualification}
                  </h3>

                  <p className="mt-2 font-medium text-purple-400">
                    {education.institution}
                  </p>

                  <p className="mt-1 text-sm text-slate-500">
                    {education.campus}
                  </p>

                  <p className="mt-3 text-sm text-slate-400">
                    {education.period}
                  </p>
                </div>

                <span
                  className={`w-fit rounded-full border px-4 py-2 text-xs font-semibold ${
                    education.status === 'In Progress'
                      ? 'border-blue-400/30 bg-blue-400/10 text-blue-400'
                      : 'border-green-400/30 bg-green-400/10 text-green-400'
                  }`}
                >
                  {education.status}
                </span>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Education