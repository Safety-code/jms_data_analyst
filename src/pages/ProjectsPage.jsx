import staticRoutingImg from '../assets/previews/static-routing-lab.jpg'
import vlanSegmentationImg from '../assets/previews/vlan-segmentation-lab.jpg'
import blockchainIpfsImg from '../assets/previews/blockchain-ipfs.jpg'
import csharpDotnetImg from '../assets/previews/csharp-dotnet.jpg'

const projects = [
  {
    id: 1,
    category: 'Computer Networking · CCNA Lab',
    title: 'Hub-and-Spoke Static Routing & Fiber Expansion',
    description:
      'Designed a multi-router Cisco Packet Tracer topology linking HQ (Cisco 2911) to two stub warehouse sites. Resolved real-world hardware hurdles including empty HWIC-1GE-SFP cages, GLC-LH-SMD fiber transceivers, stub default routing (0.0.0.0/0), and end-to-end TTL & traceroute verification.',
    tags: ['Cisco Packet Tracer', 'Cisco 2911', 'Static Routing', 'SFP Fiber'],
    image: staticRoutingImg,
    imageAlt: 'Hub-and-spoke Cisco router topology with fiber SFP links',
    link: 'https://medium.com/@jomens136/static-routing-in-cisco-packet-tracer-lan-isolations-and-stub-sites-d49e7219b7ed',
    cta: 'Read Lab Walkthrough',
  },
  {
    id: 2,
    category: 'Computer Networking · CCNA Lab',
    title: 'Office VLAN Segmentation & Layer 2 Isolation',
    description:
      'Segmented a 9-workstation Cisco 2960 office switch into isolated broadcast domains for Sales (VLAN 10), IT (VLAN 20), and HR (VLAN 30). Verified intra-VLAN reachability and inter-VLAN isolation using ICMP tests and Packet Tracer Simulation Mode ahead of Router-on-a-Stick.',
    tags: ['Cisco 2960', 'VLANs', 'Layer 2 Switching', 'Packet Tracer'],
    image: vlanSegmentationImg,
    imageAlt: 'Enterprise switch dividing workstations into isolated VLAN 10, 20, and 30 domains',
    link: 'https://medium.com/@jomens136/segmenting-office-traffic-with-vlans-in-cisco-packet-tracer-step-by-step-lab-layer-2-isolation-f583a2bcee2a',
    cta: 'Read Lab Walkthrough',
  },
  {
    id: 3,
    category: 'Distributed Systems & Blockchain',
    title: 'Privacy-Preserving Digital Evidence System',
    description:
      'Graduate thesis architecture for decentralized surveillance and forensically sound evidence management. Combines a permissioned Hyperledger Fabric network, IPFS content-addressed storage, and edge nodes for tamper-evident auditability across organizations.',
    tags: ['Go', 'Hyperledger Fabric', 'IPFS', 'Python'],
    image: blockchainIpfsImg,
    imageAlt: 'Hyperledger Fabric blockchain ledger linked to decentralized IPFS storage and edge nodes',
    link: 'https://github.com/Safety-code/blockchain-privacy-preserving',
    cta: 'View Repository on GitHub',
  },
  {
    id: 4,
    category: 'Software Engineering · In Progress',
    title: 'C# / .NET TodoManager Architecture',
    description:
      'Hands-on .NET 10 and C# project built with clean separation across Models, Services, and Storage — leveraging immutable records, enums, LINQ, pattern matching, nullable reference safety, and async System.Text.Json persistence on the roadmap toward ASP.NET Core Minimal APIs.',
    tags: ['C#', '.NET 10', 'LINQ', 'System.Text.Json'],
    image: csharpDotnetImg,
    imageAlt: 'Clean C# and .NET layered software architecture with Models, Services, and Storage',
    link: 'https://github.com/Safety-code',
    cta: 'Explore GitHub Profile',
  },
]

export default function ProjectsPage() {
  return (
    <main className="page-shell pt-32 pb-section-gap grow">
      <header className="glass-panel mx-auto mb-14 max-w-4xl rounded-3xl px-8 py-11 text-center md:px-12">
        <div>
          <p className="font-label-caps text-label-caps font-extrabold uppercase tracking-widest text-secondary mb-4">
            Networking &amp; Systems Projects
          </p>
          <h1 className="font-display text-display font-extrabold text-on-surface mb-5">
            Hands-on networking labs and distributed systems builds.
          </h1>
          <p className="mx-auto max-w-3xl font-body-lg text-body-lg font-semibold text-on-surface-variant">
            Real-world Cisco topologies, blockchain research, and software engineering projects
            documented end to end for clarity and reproducibility.
          </p>
        </div>
      </header>

      <div className="grid gap-7 md:grid-cols-2">
        {projects.map((project) => (
          <article
            key={project.id}
            className="card-hover glass-panel group flex h-full flex-col overflow-hidden rounded-3xl"
          >
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="block aspect-16/9 w-full overflow-hidden border-b border-white/70 bg-surface-container-low"
            >
              <img
                src={project.image}
                alt={project.imageAlt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </a>

            <div className="flex grow flex-col p-7 md:p-8">
              <div className="mb-3">
                <span className="font-label-caps text-label-caps font-extrabold uppercase tracking-wider text-secondary">
                  {project.category}
                </span>
              </div>

              <h2 className="font-headline-md text-headline-md font-extrabold text-on-surface mb-3 transition-colors duration-200 group-hover:text-primary">
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline decoration-2 underline-offset-4"
                >
                  {project.title}
                </a>
              </h2>

              <p className="font-body-md text-body-md font-semibold text-on-surface-variant mb-6 grow">
                {project.description}
              </p>

              <div className="mb-6 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="chip-vibrant rounded-2xl px-3 py-1 font-data-mono text-data-mono font-bold"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto inline-flex items-center gap-2 font-label-caps text-[14px] font-extrabold uppercase tracking-wider text-primary transition-colors duration-200 hover:text-secondary"
              >
                {project.cta}
                <span className="material-symbols-outlined text-[18px]">open_in_new</span>
              </a>
            </div>
          </article>
        ))}
      </div>
    </main>
  )
}
