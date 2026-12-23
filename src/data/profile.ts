export interface WorkHighlight {
  id: string;
  label: string;
  company: string;
  role: string;
  period: string;
  location: string;
  summary: string;
  decisions: string[];
  outcomes: string[];
  link?: {
    label: string;
    href: string;
  };
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  location: string;
  intro?: string;
  bullets: string[];
}

export const PROFILE = {
  name: "Amarnath B",
  monogram: "AB",
  headline: "Design Leader, Product and UX Design",
  location: "Bengaluru, Karnataka, India",
  availability:
    "Open to Director, Senior Manager, VP, and senior lead roles in product and UX design in Bengaluru, Hyderabad, Chennai, Pune, or remote.",
  introSummary:
    "17+ years leading product and UX design across digital banking, wealth management, and e-commerce. Ex-JPMorgan Chase VP who built the India UX team from first hire to 20, and Co-Founder of Bentotss.",
  email: "amarb2u@gmail.com",
  links: {
    linkedin: "https://www.linkedin.com/in/amarnath-design-leader/",
    github: "https://github.com/amarb2u",
    portfolio: "https://abuxstudio.com/",
    bentotss: "https://bentotss.com/",
  },
  aboutParagraphs: [
    "At JPMorgan Chase, I joined as the first UX hire in India, grew the team to 20 across UX, visual design, content, and front-end engineering, and designed for an app serving 54M+ customers. I also helped other business units hire, train, and mentor designers as the India UX practice grew to 40+.",
    "Before Chase, at ANZ, I led UX for the redesign of digital banking across Australia and Asia, restructured and grew a 12-person UX team, and launched ANZ Indonesia's mobile banking app. Across ANZ and JPMorgan Chase, I hired 20+ designers and promoted 10 team members.",
    "Since 2024, I have been Co-Founder and Head of Product Design at Bentotss, a direct-to-consumer brand of children's lunchware and school accessories sold through bentotss.com, owning the product and its design end to end.",
  ],
  whatIBring: [
    {
      title: "Building teams from first hire",
      detail:
        "Hired 20+ designers and promoted 10 team members across ANZ and JPMorgan Chase, scaling multi-disciplinary UX practices.",
    },
    {
      title: "Experience strategy & roadmaps",
      detail:
        "Aligning product and UX roadmaps directly to business KPIs across mobile, web, and omnichannel customer journeys.",
    },
    {
      title: "Accessibility & design systems",
      detail:
        "Owning WCAG 2.1 AA and ADA accessibility specifications in regulated banking and contributing accessible patterns to enterprise design systems.",
    },
    {
      title: "Conversational & AI-driven UX",
      detail:
        "Designing natural-language search and digital assistant experiences, and applying AI workflows for email automation and ad creatives.",
    },
  ],
  impactStats: [
    {
      value: "17+ yrs",
      label: "In digital banking, wealth management, and e-commerce",
    },
    {
      value: "54M+",
      label: "Customers served on the Chase mobile app",
    },
    {
      value: "20+ hired",
      label: "Designers hired and 10 promoted across ANZ & JPMorgan Chase",
    },
    {
      value: "15 days",
      label: "First Bentotss consignment sold out after launch (4.7/5 across 60 reviews)",
    },
  ],
  featuredWork: [
    {
      id: "bentotss",
      label: "Bentotss",
      company: "Bentotss (D2C E-Commerce)",
      role: "Co-Founder and Head of Product Design",
      period: "June 2024 – Present",
      location: "Bengaluru, India",
      summary:
        "Direct-to-consumer brand of children's lunchware and school accessories (Tritan bento boxes, steel water bottles, and Montessori bags) sold through bentotss.com.",
      decisions: [
        "Owned the product and its design end to end—from naming and product range to original designs on Tritan bento boxes (Cloud Journey, Travel Trot, Jurassic Joy).",
        "Ran sourcing and supply chain personally: visited manufacturers in China, chose the freight partner, and managed container shipping, customs clearance, warehousing, and quality checks.",
        "Built bentotss.com on Shopify with a contract engineer, and manage SEO, ads, Instagram Reels, and delivery partners using AI for email automation and ad creatives.",
      ],
      outcomes: [
        "First consignment sold out within 15 days of launch",
        "Rated 4.7 out of 5 across 60 verified customer reviews",
      ],
      link: {
        label: "Visit bentotss.com",
        href: "https://bentotss.com/",
      },
    },
    {
      id: "chase-consumer",
      label: "Chase Consumer & AI",
      company: "JPMorgan Chase & Co.",
      role: "Vice President, User Experience",
      period: "May 2016 – May 2024",
      location: "Bengaluru, India",
      summary:
        "Led UX for core Chase consumer banking products serving 54M+ customers across mobile and desktop, collaborating with US and global product and technology teams.",
      decisions: [
        "Led design of the new Chase mobile transaction search, replacing single-account, form-based search with natural-language search across all card and checking accounts.",
        "Led the Chase Digital Assistant experience, designing conversational and natural-language interactions.",
        "Owned UX strategy and roadmaps for Chase Payments and Transfers across mobile and desktop, aligned to business KPIs.",
        "As the only India-based designer on the Chase mobile app, owned accessibility for iOS, Android, and web releases to WCAG 2.1 AA and ADA requirements, securing sign-off from a US-based ADA specialist before every handoff.",
      ],
      outcomes: [
        "App serving 54M+ customers",
        "Delivering transaction search from Bengaluru helped make the case for investing in the India UX stream",
      ],
    },
    {
      id: "private-bank",
      label: "JPMorgan Private Bank",
      company: "JPMorgan Chase & Co.",
      role: "Vice President, User Experience",
      period: "May 2016 – May 2024",
      location: "Bengaluru, India",
      summary:
        "Owned end-to-end UX for JPMorgan Private Bank in Asset and Wealth Management across client-facing platforms and internal advisor tools.",
      decisions: [
        "Designed Private Bank client platforms across mobile and web covering investments, money movement, trading, and credit.",
        "Built internal tools supporting advisors, bankers, and operations teams.",
        "Defined the omnichannel experience framework, contributed accessible patterns to the enterprise design system, set design governance through standards and critiques, and presented strategy to senior executives.",
      ],
      outcomes: [
        "Grew the India UX team from first hire to 20 across UX, visual design, content, and front-end engineering",
        "Helped grow the wider India UX practice to 40+",
      ],
    },
    {
      id: "anz",
      label: "ANZ Digital Banking",
      company: "ANZ",
      role: "Senior Customer Experience Manager, Digital Banking",
      period: "April 2008 – April 2016",
      location: "India & Bengaluru",
      summary:
        "Led UX for the redesign of ANZ digital banking for Australia and Asia across mobile banking, internet banking, and ANZ.com, and set the mobile strategy for Asia.",
      decisions: [
        "Restructured and grew the UX function into a 12-person team across UX design, UI development, and visual design.",
        "Designed and launched ANZ Indonesia's hybrid mobile banking app.",
        "Led development of the ANZ Everyday Banking tablet app and led an 8-person online banking UX team for ANZ Australia and the global network.",
      ],
      outcomes: [
        "ANZ Indonesia mobile app: 9,500 registered users, 22% uptake, and 40% of mobile users active weekly",
        "ANZ Everyday Banking tablet app recognized among the Top 15 tablet banking apps by an Australian financial magazine",
      ],
    },
  ] as WorkHighlight[],
  experience: [
    {
      role: "Co-Founder and Head of Product Design",
      company: "Bentotss (startup) Ecommerce Venture",
      period: "June 2024 – Present",
      location: "Bengaluru, Karnataka, India",
      intro:
        "Direct-to-consumer brand of children's lunchware and school accessories (bento boxes, steel water bottles, and Montessori bags), sold through bentotss.com.",
      bullets: [
        "Own the product and its design end to end, from naming and the product range to the original designs on the brand's Tritan bento boxes (Cloud Journey, Travel Trot, Jurassic Joy).",
        "Ran sourcing and supply chain personally: visited manufacturers in China, chose the freight partner, and managed container shipping, customs clearance, warehousing, and quality checks.",
        "Built bentotss.com on Shopify with a contract engineer, and run SEO, ads, Instagram Reels, and delivery partners, using AI for email automation and ad creatives.",
        "Sold out the first consignment within 15 days of launch; rated 4.7 out of 5 across 60 verified customer reviews.",
      ],
    },
    {
      role: "Vice President, User Experience",
      company: "JPMorgan Chase & Co.",
      period: "May 2016 – May 2024",
      location: "Bengaluru, Karnataka, India",
      intro:
        "Led UX for key Chase consumer banking products and the JPMorgan Private Bank in Asset and Wealth Management, working with US and global business, product, and technology teams.",
      bullets: [
        "Joined as the first UX hire in India and grew the team to 20 across UX, visual design, content, and front-end engineering; helped other business units hire, train, and mentor designers as the India practice grew to 40+.",
        "Owned end-to-end UX for Private Bank client platforms (mobile, web, investments, money movement, trading, credit) and internal tools for advisors, bankers, and operations.",
        "Owned UX strategy and roadmaps for Chase Payments and Transfers across mobile and desktop, aligned to business KPIs.",
        "Led design of the new Chase mobile transaction search with a cross-functional product and engineering team, replacing single-account, form-based search with natural-language search across all card and checking accounts.",
        "As the only India-based designer on the Chase mobile app, owned accessibility for iOS, Android, and web releases to WCAG 2.1 AA and ADA requirements, securing sign-off from a US-based ADA specialist before every engineering handoff.",
        "Led the Chase Digital Assistant experience, designing conversational and natural-language interactions.",
        "Defined the omnichannel experience framework, contributed accessible patterns to the enterprise design system, set design governance through standards and critiques, and presented strategy to senior executives.",
      ],
    },
    {
      role: "Senior Customer Experience Manager, Digital Banking",
      company: "ANZ",
      period: "April 2013 – April 2016",
      location: "India",
      bullets: [
        "Led UX for the redesign of ANZ digital banking for Australia and Asia (mobile banking, internet banking, ANZ.com) and set the mobile strategy for Asia.",
        "Restructured and grew the UX function into a 12-person team across UX design, UI development, and visual design.",
        "Designed and launched ANZ Indonesia's hybrid mobile banking app: 9,500 registered users, 22% uptake, and 40% of mobile users active weekly.",
      ],
    },
    {
      role: "Manager, Online Customer Experience",
      company: "ANZ",
      period: "April 2008 – March 2013",
      location: "Bengaluru, Karnataka, India",
      bullets: [
        "Led a team of 8 delivering online banking UX for ANZ Australia and the global network.",
        "Led development of the ANZ Everyday Banking tablet app, recognised by an Australian financial magazine among the Top 15 tablet banking apps.",
      ],
    },
  ] as ExperienceItem[],
  skills: {
    listed: ["Design Strategy", "FinTech", "English Translation"],
    leadership: [
      "Building Design Teams from First Hire",
      "Experience Strategy & Roadmaps",
      "Accessibility (WCAG 2.1 AA & ADA)",
      "Enterprise Design Systems",
      "Conversational & AI-Driven UX",
      "AI-Assisted Design Workflows",
    ],
    languages: [
      "English (Full Professional)",
      "Hindi (Professional Working)",
      "Tamil",
      "Kannada",
      "Telugu",
    ],
  },
  education: [
    {
      school: "Stanford University",
      program: "Executive Education — Design thinking, Human Computer Interaction",
    },
    {
      school: "Bangalore University",
      program: "B.Sc., Physics, Chemistry, Mathematics",
    },
    {
      school: "Arena Animation",
      program:
        "Diploma in Multimedia, Web Page, Digital/Multimedia and Information Resources Design",
    },
  ],
  certifications: [
    "Management of Technology Innovation - Executive Education Program",
    "Certified Usability Analyst",
    "Accredited UX Professional",
    "AI for Business Leaders Bootcamp",
    "Certification in the Science and Art of Effective Web and Application Design",
  ],
};
