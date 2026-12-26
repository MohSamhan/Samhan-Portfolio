
import { Mail, MapPin, Send } from 'lucide-react'
import { useState } from 'react'
import emailjs from '@emailjs/browser'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })

  const [loading, setLoading] = useState(false)
  const [status, setStatus] = useState({
    type: '',
    message: '',
  })

  const handleChange = (event) => {
    const { name, value } = event.target

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    setLoading(true)
    setStatus({ type: '', message: '' })

    try {
      const templateParams = {
        from_name: formData.name,
        reply_to: formData.email,
        subject: formData.subject,
        message: formData.message,
      }

      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        templateParams,
        {
          publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
        }
      )

      setStatus({
        type: 'success',
        message: 'Your message has been sent successfully!',
      })

      setFormData({
        name: '',
        email: '',
        subject: '',
        message: '',
      })
    } catch (error) {
      console.error('EmailJS error:', error)

      setStatus({
        type: 'error',
        message: 'Unable to send your message. Please try again later.',
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#101625] px-6 py-24"
    >
      <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-blue-600/10 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-10 h-80 w-80 rounded-full bg-purple-600/10 blur-[120px]" />

      <div className="relative mx-auto max-w-6xl">
        <div className="mb-14 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-blue-400">
            Get In Touch
          </p>

          <h2 className="text-4xl font-bold text-white sm:text-5xl">
            Let's{' '}
            <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              Connect.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-7 text-slate-400">
            Interested in working together or have an opportunity?
            Feel free to get in touch.
          </p>

          <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-gradient-to-r from-blue-500 to-purple-500" />
        </div>

        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          {/* Contact information */}
          <div className="space-y-5">
            <div className="rounded-2xl border border-white/10 bg-[#080B14]/70 p-7">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400">
                <Mail size={24} />
              </div>

              <h3 className="text-xl font-semibold text-white">
                Email Me
              </h3>

              <a
                href="mailto:msamhan8@gmail.com"
                className="mt-2 inline-block text-slate-400 transition hover:text-blue-400"
              >
                msamhan8@gmail.com
              </a>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#080B14]/70 p-7">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-purple-500/10 text-purple-400">
                <MapPin size={24} />
              </div>

              <h3 className="text-xl font-semibold text-white">
                Location
              </h3>

              <p className="mt-2 text-slate-400">
                Chilaw, Sri Lanka
              </p>
            </div>

            <div className="rounded-2xl border border-blue-500/20 bg-blue-500/5 p-7">
              <h3 className="text-lg font-semibold text-white">
                Looking for opportunities
              </h3>

              <p className="mt-3 text-sm leading-7 text-slate-400">
                Open to Software Engineering Internships,
                Trainee Software Engineer and Junior Developer roles.
              </p>
            </div>
          </div>

          {/* Contact form */}
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-white/10 bg-[#080B14]/70 p-7 sm:p-9"
          >
            <h3 className="mb-7 text-2xl font-bold text-white">
              Send Me a Message
            </h3>

            <div className="mb-5 grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className="mb-2 block text-sm text-slate-300">
                  Your Name
                </label>

                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  maxLength={100}
                  autoComplete="name"
                  required
                  className="w-full rounded-xl border border-white/10 bg-[#101625] px-4 py-3 text-white outline-none transition focus:border-blue-500"
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="mb-2 block text-sm text-slate-300">
                  Your Email
                </label>

                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  maxLength={150}
                  autoComplete="email"
                  required
                  className="w-full rounded-xl border border-white/10 bg-[#101625] px-4 py-3 text-white outline-none transition focus:border-blue-500"
                />
              </div>
            </div>

            <div className="mb-5">
              <label htmlFor="contact-subject" className="mb-2 block text-sm text-slate-300">
                Subject
              </label>

              <input
                id="contact-subject"
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="Enter subject"
                maxLength={150}
                required
                className="w-full rounded-xl border border-white/10 bg-[#101625] px-4 py-3 text-white outline-none transition focus:border-blue-500"
              />
            </div>

            <div className="mb-7">
              <label htmlFor="contact-message" className="mb-2 block text-sm text-slate-300">
                Message
              </label>

              <textarea
                id="contact-message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Write your message..."
                rows={5}
                maxLength={3000}
                required
                className="w-full resize-none rounded-xl border border-white/10 bg-[#101625] px-4 py-3 text-white outline-none transition focus:border-blue-500"
              />
            </div>

            {status.message && (
              <p
                role="status"
                aria-live="polite"
                className={`mb-5 rounded-lg p-3 text-sm ${
                  status.type === 'success'
                    ? 'border border-green-500/30 bg-green-500/10 text-green-400'
                    : 'border border-red-500/30 bg-red-500/10 text-red-400'
                }`}
              >
                {status.message}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-3.5 font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? 'Sending...' : 'Send Message'}
              <Send size={18} />
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}

export default Contact
