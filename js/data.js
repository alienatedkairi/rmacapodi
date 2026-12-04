/**
 * Portfolio Content Configuration
 * --------------------------------------------------------------------------
 * Edit this file to customize personal details, skills, projects, and social
 * links without modifying layout or logic code.
 */

window.PORTFOLIO_DATA = {
  profile: {
    name: 'Reema Macapodi',
    headline: 'Network Security Specialist',
    intro:
      'I am a freshman Information Technology student building a focused foundation in resilient network defense and infrastructure security. My coursework and homelab practice center on securing topologies, enforcing access control policies, and inspecting network traffic.',
    availability: 'Freshman IT Student · Open to learning, labs & collaborations',
    location: 'Manila, PH · Remote',
    focusShort: 'Network Security',
    standing: 'Freshman · B.S. IT',
    email: 'rmacapodi112004@gmail.com',
    // Place your JPEG/PNG/WebP in assets/images/ and set the path below (e.g. 'assets/images/portrait.jpg')
    portraitImage: '',
    aboutLead:
      'As a freshman Information Technology student, I focus on understanding how networks stay resilient under pressure through clean segmentation, strict access controls, and continuous traffic visibility.',
    aboutBody1:
      'My learning path centers on Network Security. I practice IPv4 subnetting, VLAN isolation, firewall access control lists, routing fundamentals, and packet-level inspection to understand how misconfigurations expose systems and how layered defenses prevent them.',
    aboutBody2:
      'Outside foundational coursework, I build small virtual homelab topologies, document packet traces in Wireshark, and test least-privilege firewall rulebooks. My goal is to grow alongside mentors, student builders, and security-minded teams while sharpening practical engineering habits early.',
    specs: [
      { label: 'Specialization', value: 'Network Security Specialist' },
      { label: 'Core Focus', value: 'Firewall ACLs, VLANs, Packet Inspection' },
      { label: 'Technical Stack', value: 'Cisco IOS, Wireshark, Linux, Nmap' },
      { label: 'Program', value: 'B.S. Information Technology (Freshman)' },
      { label: 'Interests', value: 'Homelab topologies, threat defense, traffic analysis' }
    ],
    socials: [
      { name: 'GitHub', url: 'https://github.com/alienatedkairi'},
      { name: 'LinkedIn', url: 'https://linkedin.com'},
      { name: 'Discord', url: 'https://discord.com'}
    ]
  },

  skillCategories: [
    {
      index: '01',
      title: 'Network Security & Defense',
      description: 'Foundational perimeter hardening, traffic segmentation, and least-privilege access control concepts.',
      items: [
        { name: 'Firewall Rules & Extended ACLs', level: 4, label: 'Core Focus' },
        { name: 'VLANs & Network Segmentation', level: 4, label: 'Core Focus' },
        { name: 'Zero-Trust & Least Privilege', level: 3, label: 'Developing' },
        { name: 'Threat & Vulnerability Basics', level: 3, label: 'Foundational' }
      ],
      tags: ['Firewalls', 'ACLs', 'VLANs', 'Zero Trust']
    },
    {
      index: '02',
      title: 'Packet Analysis & Protocols',
      description: 'Packet-level inspection, IP addressing schemes, and traffic diagnostics across core protocols.',
      items: [
        { name: 'TCP/IP & IPv4 Subnetting', level: 4, label: 'Core Focus' },
        { name: 'Packet Analysis (Wireshark)', level: 3, label: 'Developing' },
        { name: 'DNS, DHCP & ARP Inspection', level: 3, label: 'Developing' },
        { name: 'Port & Service Discovery', level: 3, label: 'Foundational' }
      ],
      tags: ['Wireshark', 'TCP/IP', 'Nmap', 'DNS / ARP']
    },
    {
      index: '03',
      title: 'Routing & Infrastructure Hardening',
      description: 'Securing switch ports, configuring dynamic routing paths, and isolating DMZ network zones.',
      items: [
        { name: 'Switch Port Security & 802.1Q', level: 4, label: 'Core Focus' },
        { name: 'OSPF Routing Fundamentals', level: 3, label: 'Developing' },
        { name: 'DMZ & Perimeter Isolation', level: 3, label: 'Developing' },
        { name: 'Redundancy & Link Failover', level: 3, label: 'Foundational' }
      ],
      tags: ['Cisco IOS', 'OSPF', '802.1Q', 'Port Security']
    },
    {
      index: '04',
      title: 'Systems & Security Tooling',
      description: 'Host-level firewall configuration, Linux fundamentals, and structured network lab documentation.',
      items: [
        { name: 'Linux CLI & Host Hardening', level: 4, label: 'Core Focus' },
        { name: 'UFW & Host Firewalling', level: 3, label: 'Developing' },
        { name: 'Bash Diagnostics & Logs', level: 3, label: 'Developing' },
        { name: 'Topology & Policy Docs', level: 3, label: 'Foundational' }
      ],
      tags: ['Linux', 'UFW', 'Bash', 'Packet Tracer']
    }
  ],

  projectCategories: [
    { id: 'featured', label: 'Featured' },
    { id: 'defense', label: 'Defense & ACLs' },
    { id: 'analysis', label: 'Traffic & Routing' },
    { id: 'all', label: 'All (6)' }
  ],

  projects: [
    {
      id: 'segmented-vlan-acl-lab',
      index: 'PRJ-01',
      title: 'Segmented Campus VLAN & ACL Lab',
      category: 'defense',
      categoryLabel: 'Defense & ACLs',
      year: '2026',
      featured: true,
      // Place your JPEG/PNG/WebP in assets/images/ and set the path below (e.g. 'assets/images/project-1.jpg')
      image: '',
      placeholderLabel: 'Project Preview Placeholder',
      description:
        'Virtual multi-VLAN lab isolating student, guest, and server subnets using 802.1Q trunking, port security, and least-privilege ACLs.',
      tech: ['VLANs', 'Extended ACLs', 'Cisco IOS', '802.1Q'],
      role: 'Freshman Lab Builder',
      overview:
        'Designed a simulated campus network topology in a virtual lab environment to practice traffic isolation, restrict lateral movement between user segments, and enforce explicit permit/deny firewall rules.',
      outcomes: [
        'Separated broadcast domains across four logical departments with inter-VLAN routing.',
        'Applied extended ACL rules restricting management access to authorized subnets.',
        'Documented IP addressing plans, port assignments, and verification ping tests.'
      ],
      liveUrl: '#contact',
      repoUrl: 'https://github.com/kairitakahashi'
    },
    {
      id: 'packet-anomaly-workbook',
      index: 'PRJ-02',
      title: 'Packet Capture & Traffic Inspection Study',
      category: 'analysis',
      categoryLabel: 'Traffic & Routing',
      year: '2026',
      featured: true,
      image: '',
      placeholderLabel: 'Project Preview Placeholder',
      description:
        'Wireshark capture workbook comparing baseline DNS, ARP, and TCP handshakes against simulated port scans and malformed traffic.',
      tech: ['Wireshark', 'TCP/IP', 'Nmap', 'Packet Filters'],
      role: 'Network Security Student',
      overview:
        'Compiled annotated packet traces from controlled local testbeds to learn how reconnaissance scans, failed handshakes, and DNS lookups appear on the wire.',
      outcomes: [
        'Created reusable Wireshark display filter cheat sheets for TCP/SYN and DNS analysis.',
        'Documented behavioral differences between normal traffic and noisy port sweeps.',
        'Practiced identifying unencrypted protocols and basic spoofing indicators.'
      ],
      liveUrl: '#contact',
      repoUrl: 'https://github.com/kairitakahashi'
    },
    {
      id: 'firewall-dmz-hardening-blueprint',
      index: 'PRJ-03',
      title: 'Firewall Rulebook & DMZ Policy Lab',
      category: 'defense',
      categoryLabel: 'Defense & ACLs',
      year: '2025',
      featured: true,
      image: '',
      placeholderLabel: 'Project Preview Placeholder',
      description:
        'Least-privilege ingress and egress firewall rulebook separating public-facing test services from internal workstation subnets.',
      tech: ['Firewall Policy', 'DMZ Design', 'Implicit Deny', 'Linux UFW'],
      role: 'Security Lab Student',
      overview:
        'Practiced designing clear zone-based firewall rules that allow only required application ports into a simulated DMZ while blocking unsolicited inbound connections.',
      outcomes: [
        'Mapped service-to-port matrices before writing UFW and router ACL rules.',
        'Verified implicit deny behavior and blocked lateral SSH attempts in lab tests.',
        'Organized rule ordering documentation to prevent shadowed or overly broad rules.'
      ],
      liveUrl: '#contact',
      repoUrl: 'https://github.com/kairitakahashi'
    },
    {
      id: 'ospf-routing-failover-lab',
      index: 'PRJ-04',
      title: 'OSPF Dynamic Routing & Failover Lab',
      category: 'analysis',
      categoryLabel: 'Traffic & Routing',
      year: '2026',
      featured: true,
      image: '',
      placeholderLabel: 'Project Preview Placeholder',
      description:
        'Multi-router OSPF simulation testing passive interfaces, link cost tuning, and redundant path failover under simulated link loss.',
      tech: ['OSPF', 'Routing Tables', 'Passive Interfaces', 'Packet Tracer'],
      role: 'Freshman Lab Builder',
      overview:
        'Built a redundant core-and-distribution routing topology to study how OSPF converges after a primary link drops and how passive interfaces harden edge ports against rogue route updates.',
      outcomes: [
        'Configured OSPF passive interfaces on user-facing links to block unauthorized neighbor adjacencies.',
        'Verified deterministic backup path selection during simulated link outages.',
        'Documented routing tables and convergence behavior across all routers.'
      ],
      liveUrl: '#contact',
      repoUrl: 'https://github.com/kairitakahashi'
    },
    {
      id: 'switch-port-security-hardening',
      index: 'PRJ-05',
      title: 'Switch Port Security & MAC Hardening Lab',
      category: 'defense',
      categoryLabel: 'Defense & ACLs',
      year: '2026',
      featured: true,
      image: '',
      placeholderLabel: 'Project Preview Placeholder',
      description:
        'Layer 2 access-switch hardening exercise limiting MAC addresses per port, disabling unused ports, and mitigating DHCP spoofing risks.',
      tech: ['Port Security', 'Layer 2 Defense', 'Sticky MAC', 'Cisco IOS'],
      role: 'Network Security Student',
      overview:
        'Practiced locking down access-layer switch ports against unauthorized device connections and rogue hardware swaps in a controlled virtual campus lab.',
      outcomes: [
        'Enforced maximum MAC limits with restrict/shutdown violation modes on access ports.',
        'Assigned unused interfaces to a dedicated blackhole VLAN and administratively shut them down.',
        'Recorded verification outputs showing port-security violation counters.'
      ],
      liveUrl: '#contact',
      repoUrl: 'https://github.com/kairitakahashi'
    },
    {
      id: 'ipv4-subnetting-topology-plan',
      index: 'PRJ-06',
      title: 'VLSM Subnetting & Secure Topology Plan',
      category: 'analysis',
      categoryLabel: 'Traffic & Routing',
      year: '2025',
      featured: true,
      image: '',
      placeholderLabel: 'Project Preview Placeholder',
      description:
        'Variable-length subnet mask (VLSM) addressing blueprint allocating tight, non-overlapping IP blocks for segmented security zones.',
      tech: ['VLSM', 'IPv4 Subnetting', 'CIDR', 'Network Planning'],
      role: 'Freshman Lab Builder',
      overview:
        'Developed a clean IPv4 addressing plan dividing a /22 block into right-sized subnets for servers, workstations, guests, and point-to-point router links.',
      outcomes: [
        'Eliminated wasted address space while leaving clean CIDR boundaries for firewall rules.',
        'Simplified ACL wildcard masks by grouping trusted subnets into contiguous ranges.',
        'Delivered a complete subnet allocation table with gateways and broadcast limits.'
      ],
      liveUrl: '#contact',
      repoUrl: 'https://github.com/kairitakahashi'
    }
  ]
};
