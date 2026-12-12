import { useState } from 'react'
import { Atom, Award, Binary, Braces, Briefcase, Coffee, Database, ExternalLink, GitBranch, GitPullRequest, Github, Globe, GraduationCap, Linkedin, Mail, MapPin, Send, Server, Terminal, Trophy } from 'lucide-react'
import { Reveal, Section, TiltCard } from './ui'
import { achievements, education, experience, profile, projects, skills } from '../data'

const skillIcons = { coffee: Coffee, binary: Binary, atom: Atom, braces: Braces, server: Server, terminal: Terminal, database: Database, globe: Globe, git: GitBranch }
const achIcons = { award: Award, pr: GitPullRequest, trophy: Trophy, code: Binary }

function About() {
  return (
    <Section id="about" title="About me">
      <div className="grid gap-10 md:grid-cols-2">
        <Reveal className="space-y-4 text-slate-300 md:text-lg">
          <p>I'm a Computer Science and Engineering graduate (B.Tech, 2026) who likes turning ideas into dependable software, from the REST API to the screen the user sees.</p>
          <p>Two internships gave me hands-on practice building APIs with Java Spring Boot and Node.js, designing database schemas, writing unit tests, and working through code reviews and Agile sprints.</p>
          <p>I enjoy debugging and root cause analysis, and I practise problem solving through DSA. I'm looking for roles as a Software Engineer, Java Backend Developer or Full Stack Developer, and I'm keen to grow into AI/ML development.</p>
        </Reveal>
        <div className="space-y-4">
          {experience.map((e, i) => (
            <Reveal key={e.role} delay={i * 0.1}>
              <TiltCard className="p-5">
                <div className="flex items-start gap-3">
                  <Briefcase className="mt-1 shrink-0 text-violet-400" size={20} />
                  <div>
                    <h3 className="font-display text-lg font-semibold">{e.role}</h3>
                    <p className="text-sm text-cyan-300">{e.org} | {e.date}</p>
                    <p className="mt-2 text-sm text-slate-400">{e.text}</p>
                  </div>
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  )
}

function Skills() {
  return (
    <Section id="skills" title="Technical skills">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((s, i) => {
          const Icon = skillIcons[s.icon]
          return (
            <Reveal key={s.name} delay={(i % 3) * 0.08}>
              <TiltCard className="h-full p-5">
                <Icon className="text-cyan-300" size={26} />
                <h3 className="mt-3 font-display text-lg font-semibold">{s.name}</h3>
                <p className="mt-1 text-sm text-slate-400">{s.note}</p>
              </TiltCard>
            </Reveal>
          )
        })}
      </div>
    </Section>
  )
}

function Projects() {
  return (
    <Section id="projects" title="Projects">
      <div className="grid gap-6 lg:grid-cols-3">
        {projects.map((p, i) => (
          <Reveal key={p.title} delay={i * 0.1}>
            <TiltCard className="flex h-full flex-col p-6">
              <h3 className="font-display text-xl font-semibold grad-text">{p.title}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-300">{p.desc}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {p.tech.map((t) => <li key={t} className="rounded-full border border-violet-400/30 bg-violet-500/10 px-2.5 py-1 text-xs text-violet-200">{t}</li>)}
              </ul>
              <div className="mt-5 flex gap-4 text-sm">
                <a href={p.repo || profile.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-slate-200 hover:text-cyan-300"><Github size={16} /> GitHub</a>
                {p.live && <a href={p.live} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-slate-200 hover:text-cyan-300"><ExternalLink size={16} /> Live demo</a>}
              </div>
            </TiltCard>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

function Education() {
  return (
    <Section id="education" title="Education">
      <Reveal>
        <TiltCard className="flex max-w-2xl items-start gap-4 p-6">
          <GraduationCap className="mt-1 shrink-0 text-violet-400" size={28} />
          <div>
            <h3 className="font-display text-xl font-semibold">{education.degree}</h3>
            <p className="mt-1 text-slate-300">{education.school}</p>
            <p className="mt-2 text-sm text-cyan-300">{education.years} | CGPA: {education.cgpa}</p>
          </div>
        </TiltCard>
      </Reveal>
    </Section>
  )
}

function Achievements() {
  return (
    <Section id="achievements" title="Achievements">
      <div className="grid gap-4 sm:grid-cols-2">
        {achievements.map((a, i) => {
          const Icon = achIcons[a.icon]
          return (
            <Reveal key={a.title} delay={(i % 2) * 0.08}>
              <TiltCard className="flex h-full items-start gap-4 p-5">
                <Icon className="mt-1 shrink-0 text-cyan-300" size={24} />
                <div><h3 className="font-display text-lg font-semibold">{a.title}</h3><p className="text-sm text-slate-400">{a.text}</p></div>
              </TiltCard>
            </Reveal>
          )
        })}
      </div>
    </Section>
  )
}

function Contact() {
  const [f, setF] = useState({ name: '', email: '', message: '' })
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })
  const submit = (e) => {
    e.preventDefault()
    const body = `${f.message}\n\nFrom: ${f.name} (${f.email})`
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent('Portfolio enquiry from ' + f.name)}&body=${encodeURIComponent(body)}`
  }
  const input = 'w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none transition focus:border-violet-400'
  const link = 'inline-flex items-center gap-3 text-slate-300 transition hover:text-cyan-300'
  return (
    <Section id="contact" title="Let's work together">
      <div className="grid gap-10 md:grid-cols-2">
        <Reveal className="space-y-5">
          <p className="text-slate-300 md:text-lg">I'm a 2026 graduate looking for my first full-time role. If you have an opening or a project in mind, send me a message and I'll reply as soon as I can.</p>
          <a href={`mailto:${profile.email}`} className={link}><Mail size={20} /> {profile.email}</a><br />
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className={link}><Linkedin size={20} /> LinkedIn</a><br />
          <a href={profile.github} target="_blank" rel="noreferrer" className={link}><Github size={20} /> GitHub</a>
          <p className="flex items-center gap-3 text-slate-400"><MapPin size={20} /> {profile.location}</p>
        </Reveal>
        <Reveal delay={0.1}>
          <form onSubmit={submit} className="glass space-y-4 rounded-2xl p-6">
            <label className="block text-sm">Name<input required value={f.name} onChange={set('name')} className={`${input} mt-1`} autoComplete="name" /></label>
            <label className="block text-sm">Email<input required type="email" value={f.email} onChange={set('email')} className={`${input} mt-1`} autoComplete="email" /></label>
            <label className="block text-sm">Message<textarea required rows={4} value={f.message} onChange={set('message')} className={`${input} mt-1`} /></label>
            <button type="submit" className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-600 to-cyan-500 px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5"><Send size={16} /> Send message</button>
            <p className="text-xs text-slate-500">This opens your email app with the message filled in.</p>
          </form>
        </Reveal>
      </div>
    </Section>
  )
}

export default function Sections() {
  return (
    <>
      <About /><Skills /><Projects /><Education /><Achievements /><Contact />
      <footer className="border-t border-white/10 py-8 text-center text-sm text-slate-500">
        Designed and built by {profile.name}. Thank you for visiting.
      </footer>
    </>
  )
}
