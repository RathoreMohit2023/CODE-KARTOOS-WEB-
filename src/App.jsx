import './App.css'
import Navbar from './component/Navbar'
import Hero from './component/Hero'
import About from './component/About'

function App() {
  return (
    <div className="bg-[#050B17] text-white min-h-screen">
      <Navbar />
      <main className="pt-24">
        <Hero />
        <About />

        <section id="services" className="px-6 py-24">
          <div className="max-w-7xl mx-auto space-y-10 text-center">
            <div className="space-y-3">
              <p className="text-sm uppercase tracking-[0.4em] text-[#38B4FF]">Our Services</p>
              <h2 className="text-3xl font-semibold text-white md:text-4xl">What We Do</h2>
              <p className="mx-auto max-w-2xl text-slate-300">
                End-to-end software solutions tailored to meet your business needs.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-4">
              {[
                {
                  title: 'Custom Software Development',
                  description: 'Building scalable, secure and high-performance software tailored to your needs.',
                },
                {
                  title: 'Mobile App Development',
                  description: 'Creating intuitive and feature-rich mobile applications for iOS and Android.',
                },
                {
                  title: 'Web Development',
                  description: 'Developing modern, responsive and fast websites and web applications.',
                },
                {
                  title: 'UI/UX Design',
                  description: 'Designing user-centric interfaces that deliver seamless digital experiences.',
                },
              ].map((service) => (
                <div key={service.title} className="rounded-[28px] border border-white/10 bg-white/5 p-6 text-left shadow-xl shadow-[#00000033] backdrop-blur-xl">
                  <h3 className="mb-3 text-lg font-semibold text-white">{service.title}</h3>
                  <p className="text-sm leading-7 text-slate-300">{service.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="projects" className="px-6 py-24 bg-[#07111F]">
          <div className="max-w-7xl mx-auto">
            <div className="mb-10 text-center">
              <p className="text-sm uppercase tracking-[0.4em] text-[#38B4FF]">Our Projects</p>
              <h2 className="text-3xl font-semibold text-white md:text-4xl">Projects That Speak For Themselves.</h2>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              {[
                { title: 'E-Commerce Platform', description: 'A complete e-commerce solution with admin dashboard and payment integration.' },
                { title: 'Task Management App', description: 'A productivity app to manage tasks, teams and workflows efficiently.' },
                { title: 'Analytics Dashboard', description: 'A real-time analytics dashboard with data visualization and reporting.' },
              ].map((project) => (
                <div key={project.title} className="rounded-[28px] border border-white/10 bg-white/5 p-6 shadow-xl shadow-[#00000040]">
                  <h3 className="text-xl font-semibold text-white">{project.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-300">{project.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="px-6 py-24">
          <div className="max-w-7xl mx-auto grid gap-12 lg:grid-cols-[0.9fr_1.1fr] items-center">
            <div className="space-y-6">
              <p className="text-sm uppercase tracking-[0.4em] text-[#38B4FF]">Contact Us</p>
              <h2 className="text-3xl font-semibold text-white md:text-4xl">Let’s Build Something Amazing Together.</h2>
              <p className="max-w-xl text-slate-300">
                Have a project in mind or want to learn more about what we do? Drop us a message and we’ll get back to you.
              </p>
              <div className="space-y-4 text-sm text-slate-300">
                <p>info@codekartoos.com</p>
                <p>+123 456 7890</p>
                <p>Your City, Country</p>
              </div>
            </div>

            <div className="rounded-[32px] border border-white/10 bg-white/5 p-6 shadow-xl shadow-[#00000040]">
              <form className="grid gap-4">
                <input className="w-full rounded-2xl border border-white/10 bg-slate-950/90 px-4 py-3 text-sm text-white placeholder:text-slate-500" placeholder="Your Name" />
                <input className="w-full rounded-2xl border border-white/10 bg-slate-950/90 px-4 py-3 text-sm text-white placeholder:text-slate-500" placeholder="Your Email" />
                <input className="w-full rounded-2xl border border-white/10 bg-slate-950/90 px-4 py-3 text-sm text-white placeholder:text-slate-500" placeholder="Subject" />
                <textarea className="min-h-[160px] w-full rounded-2xl border border-white/10 bg-slate-950/90 px-4 py-3 text-sm text-white placeholder:text-slate-500" placeholder="Your Message" />
                <button type="button" className="rounded-full bg-[#0066FF] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#0081FF]">Send Message</button>
              </form>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}

export default App
