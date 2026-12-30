import vlanSegmentationImg from '../assets/previews/vlan-segmentation-lab.jpg'
import staticRoutingImg from '../assets/previews/static-routing-lab.jpg'
import bandit6to10Img from '../assets/previews/bandit-ctf-6-10.jpg'
import bandit0to5Img from '../assets/previews/bandit-ctf-0-5.jpg'
import linuxBasicsImg from '../assets/previews/linux-basics.jpg'
import kaliPermissions2Img from '../assets/previews/kali-permissions-2.svg'
import kaliPermissions1Img from '../assets/previews/kali-permissions-1.jpg'
import domainPrivacyImg from '../assets/previews/domain-privacy.svg'

export const MEDIUM_PROFILE_URL = 'https://medium.com/@jomens136'

export const blogCategories = ['All', 'Networking', 'Linux', 'Security & CTF']

export const posts = [
  {
    id: 1,
    date: 'Dec 7, 2026',
    readTime: '5 min read',
    category: 'Networking',
    featured: true,
    image: vlanSegmentationImg,
    imageAlt: 'Cisco 2960 VLAN segmentation lab showing isolated VLAN 10, 20, and 30 domains',
    title:
      'Segmenting Office Traffic with VLANs in Cisco Packet Tracer: Step-by-Step Lab & Layer 2 Isolation Proof',
    excerpt:
      'Step-by-step Cisco 2960 switch lab segmenting Sales, IT, and HR into VLANs 10, 20, and 30 — with Layer 2 broadcast-domain isolation verified via ping and Simulation Mode.',
    tags: ['CCNA', 'Cisco Packet Tracer', 'VLAN', 'Networking'],
    link: 'https://medium.com/@jomens136/segmenting-office-traffic-with-vlans-in-cisco-packet-tracer-step-by-step-lab-layer-2-isolation-f583a2bcee2a',
  },
  {
    id: 2,
    date: 'Nov 25, 2026',
    readTime: '9 min read',
    category: 'Networking',
    featured: true,
    image: staticRoutingImg,
    imageAlt: 'Cisco Packet Tracer hub-and-spoke static routing and fiber SFP topology',
    title: 'Static Routing in Cisco Packet Tracer: LAN Isolations and Stub Sites',
    excerpt:
      'Building a multi-router hub-and-spoke topology across HQ and stub warehouse sites — including troubleshooting Cisco 2911 HWIC-1GE-SFP cages, GLC-LH-SMD transceivers, default routes, and traceroute verification.',
    tags: ['Cisco Packet Tracer', 'Static Routing', 'SFP Fiber', 'LANs'],
    link: 'https://medium.com/@jomens136/static-routing-in-cisco-packet-tracer-lan-isolations-and-stub-sites-d49e7219b7ed',
  },
  {
    id: 3,
    date: 'Jun 23, 2025',
    readTime: '3 min read',
    category: 'Security & CTF',
    image: bandit6to10Img,
    imageAlt: 'OverTheWire Bandit Levels 6 to 10 Linux CLI pipeline and CTF challenge preview',
    title: 'OverTheWire Wargames: Bandit (Level 6–10) Walkthroughs',
    excerpt:
      'Continuing the OverTheWire Bandit wargame from Level 5 through Level 10 — locating files by ownership, size, and encoding using practical Linux command-line pipelines.',
    tags: ['OverTheWire', 'Bandit CTF', 'Linux CLI'],
    link: 'https://medium.com/@jomens136/overthewire-wargames-bandit-level-6-10-walkthroughs-4c488db3dc1a',
  },
  {
    id: 4,
    date: 'Jun 16, 2025',
    readTime: '2 min read',
    category: 'Security & CTF',
    image: bandit0to5Img,
    imageAlt: 'OverTheWire Bandit Levels 0 to 5 SSH terminal and Capture The Flag preview',
    title: 'OverTheWire Wargames: Bandit (Level 0–5) Walkthroughs',
    excerpt:
      'A hands-on beginner walkthrough of OverTheWire Bandit Levels 0 to 5, covering SSH access, hidden files, dashed filenames, and core Linux terminal essentials.',
    tags: ['OverTheWire', 'Bandit CTF', 'Linux'],
    link: 'https://medium.com/@jomens136/overthewire-wargames-bandit-level-0-5-walkthroughs-29f1167f4d20',
  },
  {
    id: 5,
    date: 'Oct 18, 2022',
    readTime: '6 min read',
    category: 'Linux',
    image: linuxBasicsImg,
    imageAlt: 'Linux terminal command line and directory navigation preview',
    title: 'Basic Linux Commands for Beginners',
    excerpt:
      'An introductory guide to essential Linux command-line navigation, file management, and foundational shell operations for newcomers.',
    tags: ['Linux', 'Command Line', 'Tutorial'],
    link: 'https://medium.com/@jomens136/basic-linux-commands-for-beginners-15d510111d5d',
  },
  {
    id: 6,
    date: 'Mar 22, 2022',
    readTime: '6 min read',
    category: 'Linux',
    pinned: true,
    image: kaliPermissions2Img,
    imageAlt: 'Kali Linux directory access control and file ownership permissions preview',
    title: 'Controlling Directory and File Permissions in Kali Linux – Part 2',
    excerpt:
      'Part 2 of the Kali Linux file-permission series diving deeper into access controls, modifying ownership and permission bits, and securing directories.',
    tags: ['Kali Linux', 'Permissions', 'Linux Commands'],
    link: 'https://medium.com/@jomens136/controlling-directory-and-file-permissions-in-kali-linux-part-2-bb4e0f0dfe4a',
  },
  {
    id: 7,
    date: 'Mar 4, 2022',
    readTime: '10 min read',
    category: 'Linux',
    image: kaliPermissions1Img,
    imageAlt: 'Kali Linux file permissions rwx badges and security locks preview',
    title: 'Controlling Directory and File Permissions in Kali Linux in 2022',
    excerpt:
      'A comprehensive breakdown of Linux user, group, and other permission models in Kali Linux, covering read, write, and execute rights from the ground up.',
    tags: ['Kali Linux', 'Permissions', 'Linux Files'],
    link: 'https://medium.com/@jomens136/controlling-directory-and-file-permissions-in-kali-linux-in-2022-7964998af864',
  },
  {
    id: 8,
    date: 'Feb 20, 2022',
    readTime: '4 min read',
    category: 'Security & CTF',
    image: domainPrivacyImg,
    imageAlt: 'WHOIS domain lookup and privacy protection security shield preview',
    title: 'Is Domain Privacy Protection Always Safe?',
    excerpt:
      'Examining how WHOIS lookups expose domain registrant data and evaluating the real-world strengths and limitations of WHOIS domain privacy protection.',
    tags: ['Privacy Protection', 'WHOIS', 'Domains'],
    link: 'https://medium.com/@jomens136/is-domain-privacy-protection-always-safe-aa5af6b91ffd',
  },
]
