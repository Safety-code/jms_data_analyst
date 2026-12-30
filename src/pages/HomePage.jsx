import { Link } from 'react-router-dom'
import safetyImg from '../assets/safety.jpg'

const RESUME_URL = 'https://drive.proton.me/urls/GY9JYYA954#nSz0z3Ip86z4'

const skills = [
  {
    icon: 'router',
    title: 'Computer Networking & Systems',
    items: [
      'Cisco Packet Tracer',
      'Static & Default Routing',
      'VLANs',
      'VLSM Subnetting',
      'Linux / Kali',
      'Hyperledger Fabric',
      'IPFS',
    ],
  },
  {
    icon: 'code',
    title: 'Languages & Development',
    items: ['Python', 'SQL', 'Go', 'C# / .NET', 'JavaScript', 'React'],
  },
  {
    icon: 'insert_chart',
    title: 'Data & Analytics Tools',
    items: ['Power BI', 'Excel', 'Jupyter', 'Pandas', 'NumPy', 'Git & GitHub'],
  },
]

const socials = [
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/in/joseph-mens/',
    icon: (
      <svg aria-hidden="true" className="h-7 w-7" viewBox="0 0 24 24" fill="currentColor">
        <path d="M4.98 3.5C4.98 4.88 3.86 6 2.5 6S.02 4.88.02 3.5 1.14 1 2.5 1s2.48 1.12 2.48 2.5ZM.35 8h4.3v15h-4.3V8Zm7.48 0h4.12v2.05h.06c.57-1.08 1.98-2.22 4.08-2.22 4.36 0 5.16 2.87 5.16 6.6V23h-4.3v-7.6c0-1.81-.03-4.14-2.52-4.14-2.52 0-2.9 1.97-2.9 4V23h-4.3V8Z" />
      </svg>
    ),
  },
  {
    name: 'GitHub',
    href: 'https://github.com/Safety-code',
    icon: (
      <svg aria-hidden="true" className="h-7 w-7" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.38 7.86 10.91.58.1.79-.25.79-.56v-2.15c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.04 0 0 .98-.31 3.17 1.18A11.03 11.03 0 0 1 12 6.03c.98 0 1.96.13 2.88.39 2.2-1.49 3.17-1.18 3.17-1.18.63 1.58.23 2.75.11 3.04.74.81 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.26 5.68.42.36.78 1.06.78 2.14v3.16c0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
      </svg>
    ),
  },
  {
    name: 'Medium',
    href: 'https://medium.com/@jomens136',
    icon: (
      <svg aria-hidden="true" className="h-7 w-7" viewBox="0 0 24 24" fill="currentColor">
        <path d="M13.54 12a6.8 6.8 0 0 1-6.77 6.82A6.8 6.8 0 0 1 0 12a6.8 6.8 0 0 1 6.77-6.82A6.8 6.8 0 0 1 13.54 12Zm7.42 0c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42 3.38 2.88 3.38 6.42Zm3.04 0c0 3.17-.53 5.75-1.19 5.75-.66 0-1.19-2.58-1.19-5.75s.53-5.75 1.19-5.75c.66 0 1.19 2.58 1.19 5.75Z" />
      </svg>
    ),
  },
  {
    name: 'X (Twitter)',
    href: 'https://twitter.com/Safety_98',
    icon: (
      <svg aria-hidden="true" className="h-7 w-7" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
]

export default function HomePage() {
  return (
    <main className="page-shell pt-32 pb-section-gap grow">
      <section className="glass-panel mb-section-gap rounded-3xl px-8 py-12 md:px-12 md:py-16">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-12 text-center md:flex-row md:text-left">
          <div className="flex-1 order-2 md:order-1">
            <p className="mb-4 font-label-caps text-label-caps font-extrabold uppercase tracking-widest text-secondary">
              Joseph Mensah · CCNA Track &amp; Distributed Systems
            </p>
            <h1 className="mb-6 max-w-3xl font-display text-[40px] font-extrabold leading-[1.08] tracking-[-0.02em] text-on-surface md:text-[52px]">
              <span className="text-primary">Computer Networking</span>
              <br />
              &amp; Resilient Systems.
            </h1>
            <p className="font-body-lg text-body-lg font-semibold text-on-surface-variant mb-9 max-w-2xl">
              I design and verify multi-router network topologies, VLAN segmentation, and
              privacy-preserving distributed architectures — combining Cisco networking, Linux,
              blockchain, data analytics, and modern software engineering.
            </p>
            <div className="flex flex-wrap justify-center gap-4 md:justify-start">
              <Link
                to="/projects"
                className="vibrant-button inline-flex items-center gap-2 rounded-2xl px-7 py-3.5 font-label-caps text-[14px] font-extrabold uppercase tracking-wider text-white transition-all duration-200"
              >
                View Projects
                <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
              </Link>
              <a
                href={RESUME_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-2xl border border-white/80 bg-white/80 px-7 py-3.5 font-label-caps text-[14px] font-extrabold uppercase tracking-wider text-primary shadow-level-1 transition-all duration-200 hover:-translate-y-0.5 hover:bg-white hover:text-secondary"
              >
                <span className="material-symbols-outlined text-[18px]">description</span>
                Download Resume
              </a>
            </div>
          </div>

          <div className="flex-1 order-1 md:order-2 flex w-full flex-col items-center md:items-end">
            <div className="relative h-72 w-72 overflow-hidden rounded-[36px] border-4 border-white/80 shadow-level-2 md:h-88 md:w-88">
              <img
                alt="Joseph Mensah portrait"
                className="object-cover object-top w-full h-full"
                src={safetyImg}
              />
            </div>
            <div className="mt-6 flex flex-wrap justify-center gap-3.5 md:justify-end">
              {socials.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  title={social.name}
                  className="inline-flex h-15 w-15 items-center justify-center rounded-2xl border border-white/80 bg-white/80 text-primary shadow-level-1 transition-all duration-200 hover:-translate-y-1 hover:bg-white hover:text-secondary"
                >
                  {social.icon}
                </a>
              ))}
              <a
                href="#contact"
                aria-label="Contact"
                title="Contact"
                className="inline-flex h-15 w-15 items-center justify-center rounded-2xl border border-white/80 bg-white/80 text-primary shadow-level-1 transition-all duration-200 hover:-translate-y-1 hover:bg-white hover:text-secondary"
              >
                <svg aria-hidden="true" className="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="20" height="16" x="2" y="4" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="mb-section-gap">
        <div className="mb-10 text-left">
          <h2 className="font-headline-lg text-headline-lg font-extrabold leading-tight text-on-surface">
            Technical Skills
          </h2>
          <p className="max-w-2xl font-body-md text-body-md font-semibold text-on-surface-variant mt-3">
            Bridging network engineering, Linux systems, distributed infrastructure, and software
            &amp; data tooling.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {skills.map((skill) => (
            <div
              key={skill.title}
              className="card-hover glass-panel rounded-3xl p-8"
            >
              <div className="flex items-center gap-3 mb-6">
                <span className="material-symbols-outlined text-[26px] text-primary">
                  {skill.icon}
                </span>
                <h3 className="font-headline-md text-[20px] font-extrabold leading-snug text-on-surface">
                  {skill.title}
                </h3>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {skill.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-2xl border border-[#a9d8f4] bg-[#dff2ff]/80 px-3 py-1 font-body-md text-[15px] font-bold leading-6 text-[#111827] shadow-[inset_0_0_0_1px_rgba(219,39,119,0.12)]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}
