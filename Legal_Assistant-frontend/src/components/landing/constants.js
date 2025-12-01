// Constants and static data for Landing Page

// Animation variants
export const fadeInUp = {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0 }
};

export const staggerContainer = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.15
        }
    }
};

// Specialties for rotating text
export const specialties = [
    'Criminal Law',
    'Family Law',
    'Corporate Law',
    'Immigration',
    'Real Estate',
    'IP Law',
    'Litigation',
    'Employment Law',
    'Personal Injury',
    'Tax Law'
];

// Stats data
export const statsData = [
    { label: "Reduced non-billable hours for associates", icon: "⏳", color: "bg-purple-50 text-purple-700" },
    { label: "Faster case research & citation", icon: "⚖️", color: "bg-orange-50 text-orange-700" },
    { label: "Improved client intake & conversion", icon: "🤝", color: "bg-green-50 text-green-700" }
];

// Features data
export const featuresData = [
    {
        title: "Instant Case Research",
        desc: "Real-time analysis of statutes, case law, and regulations across federal and state jurisdictions."
    },
    {
        title: "Smart Client Intake",
        desc: "Intelligently qualify leads and gather case details 24/7 using structured legal intake flows."
    },
    {
        title: "Secure Drafting",
        desc: "Draft contracts, motions, and memos in seconds with enterprise-grade encryption and privilege protection."
    }
];

// Specialties section data
export const specialtiesData = [
    {
        icon: "⚖️",
        title: "Solo Practitioners",
        desc: "Handle more cases without burnout. Automate intake, research, and basic drafting."
    },
    {
        icon: "🏢",
        title: "Small & Mid-Size Firms",
        desc: "Scale your practice efficiently. Give every associate a 24/7 AI paralegal assistant."
    },
    {
        icon: "💼",
        title: "Corporate Legal Depts",
        desc: "Streamline contract review and compliance checks with consistent, automated playbooks."
    },
    {
        icon: "🏛️",
        title: "Litigation Teams",
        desc: "Analyze thousands of discovery documents and find the 'smoking gun' evidence faster."
    }
];

// Innovation data
export const innovationData = [
    { title: "Legal NLP", desc: "Understand complex legal queries, Latin maxims, and jurisdictional nuances." },
    { title: "Case Law Database", desc: "Access to millions of court rulings, statutes, and regulations updated daily." },
    { title: "Privilege Protection", desc: "Designed to maintain attorney-client privilege with strict data isolation." }
];

// Solutions data
export const solutionsData = [
    {
        title: "Criminal Defense",
        desc: "Analyze evidence, research sentencing guidelines, and draft motions to suppress.",
        icon: "⚖️"
    },
    {
        title: "Family Law",
        desc: "Streamline divorce intake, calculate support payments, and draft custody agreements.",
        icon: "👨‍👩‍👧‍👦"
    },
    {
        title: "Immigration",
        desc: "Navigate complex visa requirements and automate form filling for clients.",
        icon: "🛂"
    },
    {
        title: "Corporate Transactions",
        desc: "Review NDAs, MSAs, and employment contracts against your firm's playbooks.",
        icon: "💼"
    }
];

// FAQ items
export const faqItems = [
    {
        question: 'Is the legal advice accurate?',
        answer: 'The bot provides legal information and research assistance based on cited sources. It does not replace the professional judgment of a licensed attorney.'
    },
    {
        question: 'Is client data confidential?',
        answer: 'Yes. We use end-to-end encryption and strict access controls. We do not train our public models on your confidential client data.'
    },
    {
        question: 'Can it draft state-specific documents?',
        answer: 'Yes. You can specify the jurisdiction (e.g., California, New York) and the bot will adapt its drafting to local rules and statutes.'
    },
    {
        question: 'Does it integrate with Clio or MyCase?',
        answer: 'We have integrations with major practice management software on our roadmap. API access is available for custom integrations.'
    },
    {
        question: 'How much time does it save?',
        answer: 'Firms report saving 10-15 hours per week per lawyer on non-billable tasks like research, intake, and first-drafting.'
    },
    {
        question: 'Is there a free trial?',
        answer: 'Yes. You can try the Professional plan free for 14 days to see how it fits your workflow.'
    }
];

// Pricing tiers (One-time payment model)
export const pricingTiers = [
    {
        name: "Starter",
        subtitle: "For Solo Lawyers",
        price: "$0",
        period: "Forever",
        description: "Essential research tools for individual practitioners",
        features: [
            "AI Legal Research Assistant",
            "Basic Document Drafting",
            "50 Queries / Month",
            "Federal Law Database",
            "Email Support"
        ],
        cta: "Start Free",
        highlighted: false,
        icon: "⚖️"
    },
    {
        name: "Professional",
        subtitle: "For Growing Firms",
        price: "$199",
        period: "/ month",
        description: "Full power for small to mid-sized teams",
        features: [
            "Everything in Starter",
            "Unlimited Queries",
            "State Law Databases",
            "Client Intake Automation",
            "Contract Review",
            "Priority Support",
            "Up to 5 Users"
        ],
        cta: "Start Trial",
        highlighted: true,
        icon: "🚀"
    },
    {
        name: "Enterprise",
        subtitle: "For Large Organizations",
        price: "Custom",
        period: "Contact Us",
        description: "Custom solutions for large firms & corporate counsel",
        features: [
            "Everything in Professional",
            "Custom Knowledge Base",
            "On-Premise Deployment Option",
            "SSO & Advanced Security",
            "Dedicated Account Manager",
            "API Access",
            "Unlimited Users"
        ],
        cta: "Contact Sales",
        highlighted: false,
        icon: "🏢"
    }
];

// Technology partners/stack
export const technologyData = [
    {
        name: "Google Gemini AI",
        description: "Advanced legal reasoning engine",
        icon: "🤖",
        category: "AI Engine"
    },
    {
        name: "LangChain",
        description: "Context-aware legal chains",
        icon: "🔗",
        category: "AI Framework"
    },
    {
        name: "Pinecone",
        description: "Vector search for case law",
        icon: "🌲",
        category: "Vector DB"
    },
    {
        name: "React + Vite",
        description: "Fast, responsive interface",
        icon: "⚛️",
        category: "Frontend"
    },
    {
        name: "AES-256",
        description: "Bank-grade encryption",
        icon: "🔒",
        category: "Security"
    },
    {
        name: "SOC 2 Type II",
        description: "Compliance ready",
        icon: "✅",
        category: "Compliance"
    }
];

// Roadmap items
export const roadmapData = [
    {
        status: "live",
        title: "AI Legal Research",
        description: "Instant answers from US Code, CFR, and Federal Case Law",
        quarter: "Now Available"
    },
    {
        status: "live",
        title: "Document Drafting",
        description: "Generate contracts, memos, and letters in seconds",
        quarter: "Now Available"
    },
    {
        status: "in-progress",
        title: "State Law Expansion",
        description: "Adding 50-state statutory and case law coverage",
        quarter: "Q1 2025"
    },
    {
        status: "in-progress",
        title: "Practice Management Sync",
        description: "Two-way sync with Clio, MyCase, and PracticePanther",
        quarter: "Q1 2025"
    },
    {
        status: "planned",
        title: "E-Discovery Suite",
        description: "AI-powered document review and relevance tagging",
        quarter: "Q2 2025"
    },
    {
        status: "planned",
        title: "Court Docket Integration",
        description: "Real-time alerts on case filings and deadlines",
        quarter: "Q3 2025"
    }
];

// Security & compliance features
export const securityFeatures = [
    {
        title: "Attorney-Client Privilege",
        description: "Architecture designed to support privilege claims with strict data segregation and non-retention options.",
        icon: "🤐"
    },
    {
        title: "AES-256 Encryption",
        description: "All client data is encrypted at rest and in transit using military-grade AES-256 encryption standards.",
        icon: "🔐"
    },
    {
        title: "Audit Trails",
        description: "Comprehensive logs of all system access and AI interactions for compliance and billing verification.",
        icon: "📋"
    },
    {
        title: "Data Sovereignty",
        description: "Choose where your data resides to comply with local jurisdictional requirements.",
        icon: "🌍"
    },
    {
        title: "Role-Based Access",
        description: "Granular permissions ensure partners, associates, and staff only see what they need to see.",
        icon: "👥"
    },
    {
        title: "Zero-Training Guarantee",
        description: "We contractually guarantee that your confidential data is never used to train our public models.",
        icon: "🚫"
    }
];

// Structured Data for SEO
export const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "SoftwareApplication",
            "name": "Legal Bot AI",
            "applicationCategory": "LegalApplication",
            "operatingSystem": "Web",
            "offers": {
                "@type": "Offer",
                "price": "0",
                "priceCurrency": "USD"
            },
            "description": "AI-powered legal assistant for lawyers and law firms, providing instant legal research, document drafting, and client intake automation."
        },
        {
            "@type": "FAQPage",
            "mainEntity": [
                {
                    "@type": "Question",
                    "name": "Is the legal advice accurate?",
                    "acceptedAnswer": {
                        "@type": "Answer",
                        "text": "The bot provides legal information and research assistance based on cited sources. It does not replace the professional judgment of a licensed attorney."
                    }
                },
                {
                    "@type": "Question",
                    "name": "Is client data confidential?",
                    "acceptedAnswer": {
                        "@type": "Answer",
                        "text": "Yes. We use end-to-end encryption and strict access controls. We do not train our public models on your confidential client data."
                    }
                },
                {
                    "@type": "Question",
                    "name": "Who is Legal Bot AI for?",
                    "acceptedAnswer": {
                        "@type": "Answer",
                        "text": "Legal Bot AI is built for solo practitioners, law firms, and corporate legal departments who need fast, reliable legal support tools."
                    }
                }
            ]
        }
    ]
};
