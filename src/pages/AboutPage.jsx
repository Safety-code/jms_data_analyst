import safetyImg from '../assets/safety.jpg'

const RESUME_URL = 'https://drive.proton.me/urls/GY9JYYA954#nSz0z3Ip86z4'

const stats = [
  { value: 'CCNA', label: 'Networking Track' },
  { value: '8+', label: 'Medium Articles' },
  { value: '6+', label: 'Core Languages' },
  { value: 'BSc', label: 'Blockchain Thesis' },
]

const expertise = [
  {
    icon: 'router',
    title: 'Computer Networking',
    description:
      'Building and testing multi-router, multi-LAN topologies in Cisco Packet Tracer — static and default routing, VLAN segmentation, VLSM subnetting, SFP fiber expansion, and end-to-end reachability verification.',
  },
  {
    icon: 'hub',
    title: 'Distributed Systems & Blockchain',
    description:
      'Researching and engineering a privacy-preserving digital evidence management system combining Hyperledger Fabric, IPFS forensic storage, and edge devices across multi-organization topologies.',
  },
  {
    icon: 'terminal',
    title: 'Linux & Systems Security',
    description:
      'Hands-on Linux administration, Kali Linux file and directory permissions, command-line workflows, OverTheWire Bandit wargames, and foundational security analysis.',
  },
  {
    icon: 'analytics',
    title: 'Data Analytics & Software Dev',
    description:
      'Developing applications and analytical pipelines using Python, SQL, Go, C# (.NET), React, Power BI, Pandas, and NumPy — backed by technical documentation and educational writing.',
  },
]

export default function AboutPage() {
  return (
    <main className="page-shell pt-32 pb-section-gap grow">
      <section className="glass-panel mb-section-gap rounded-3xl px-8 py-12 md:px-12 md:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-center">
          <div className="space-y-6 md:col-span-7">
            <p className="font-display text-[20px] md:text-[22px] font-extrabold uppercase tracking-widest text-secondary">
              About Me
            </p>
            <h1 className="max-w-3xl font-display text-[38px] font-extrabold leading-[1.08] tracking-[-0.02em] text-on-surface md:text-[48px]">
              Computer Networking, <span className="text-primary">Distributed Systems</span> &amp;
              Applied Tech.
            </h1>
            <p className="font-body-lg text-body-lg font-semibold text-on-surface-variant max-w-2xl">
              I&apos;m a graduate computer science student and technologist based in Ghana, working
              at the intersection of computer networking, distributed systems, and blockchain. My
              thesis focuses on a privacy-preserving digital evidence management system powered by
              Hyperledger Fabric, IPFS, and edge devices.
            </p>
            <p className="font-body-md text-body-md font-semibold text-on-surface-variant max-w-2xl">
              I&apos;m currently pursuing my CCNA — designing and verifying multi-router, multi-LAN
              labs in Cisco Packet Tracer — while expanding my software engineering and analytics
              toolkit across Python, Go, SQL, Power BI, React, and C# / .NET.
            </p>
            <div className="pt-2">
              <a
                href={RESUME_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="vibrant-button inline-flex items-center gap-2 rounded-2xl px-7 py-3.5 font-label-caps text-[14px] font-extrabold uppercase tracking-wider text-white transition-all duration-200"
              >
                <span className="material-symbols-outlined text-[18px]">description</span>
                View Resume (PDF)
              </a>
            </div>
          </div>

          <div className="flex justify-center md:col-span-5 md:justify-end">
            <div className="relative w-full max-w-100 aspect-4/5 overflow-hidden rounded-[36px] border-4 border-white/80 bg-surface-container-high shadow-level-2">
              <img
                className="h-full w-full object-cover object-top"
                src={safetyImg}
                alt="Joseph Mensah portrait"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="mb-section-gap grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {stats.map((s) => (
          <div
            key={s.label}
            className="card-hover glass-panel rounded-3xl p-8 text-center"
          >
            <p className="font-display text-[44px] font-extrabold leading-none vibrant-text mb-3">
              {s.value}
            </p>
            <p className="font-label-caps text-label-caps font-extrabold uppercase tracking-widest text-on-surface-variant">
              {s.label}
            </p>
          </div>
        ))}
      </section>

      <section className="mb-section-gap">
        <div className="mb-10">
          <h2 className="text-center font-headline-lg text-headline-lg font-extrabold text-on-surface">
            Areas of Expertise
          </h2>
          <p className="mx-auto max-w-2xl text-center font-body-md text-body-md font-semibold text-on-surface-variant mt-4">
            From packet-level network troubleshooting to permissioned blockchain architectures and
            data-driven applications.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {expertise.map((item) => (
            <div
              key={item.title}
              className="card-hover glass-panel group flex items-start gap-5 rounded-3xl p-8"
            >
              <span className="material-symbols-outlined text-primary text-[40px] mt-1">
                {item.icon}
              </span>
              <div>
                <h3 className="font-headline-md text-headline-md font-extrabold text-on-surface mb-2.5 transition-colors duration-200 group-hover:text-primary">
                  {item.title}
                </h3>
                <p className="font-body-md text-body-md font-semibold text-on-surface-variant">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}
