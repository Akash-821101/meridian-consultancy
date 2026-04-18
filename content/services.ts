export interface Service {
  id: string;
  title: string;
  eyebrow: string;
  description: string;
  deliverables: string[];
  outcomes: string[];
}

export const services: Service[] = [
  {
    id: "strategy-transformation",
    title: "Strategy & Transformation",
    eyebrow: "01",
    description:
      "We partner with boards and executive teams to architect strategies that endure market volatility. From competitive positioning to full-scale transformation programs, we convert ambiguity into clarity and action.",
    deliverables: [
      "Corporate and portfolio strategy",
      "Business model redesign",
      "Market entry and expansion",
      "Merger integration and carve-out",
      "Transformation roadmap development",
    ],
    outcomes: [
      "$840M incremental revenue for a Tier-1 European bank",
      "60% online revenue increase for a Fortune 100 retailer",
    ],
  },
  {
    id: "financial-advisory",
    title: "Financial Advisory",
    eyebrow: "02",
    description:
      "Rigorous financial architecture for complex capital decisions. We advise sovereign funds, financial institutions, and corporate treasuries on portfolio construction, risk frameworks, and value creation mandates.",
    deliverables: [
      "Portfolio optimization and rebalancing",
      "Capital allocation frameworks",
      "Value creation plans for PE-backed assets",
      "Treasury and risk management",
      "Financial restructuring",
    ],
    outcomes: [
      "11.2% annualized returns for a $120B sovereign wealth fund",
      "$840M in value unlocked from post-regulatory restructuring",
    ],
  },
  {
    id: "digital-technology",
    title: "Digital & Technology",
    eyebrow: "03",
    description:
      "Technology transformation grounded in business outcomes — not technology for its own sake. We lead large-scale digitization programs, enterprise architecture decisions, and AI adoption strategies.",
    deliverables: [
      "Digital transformation strategy and execution",
      "Enterprise architecture and technology roadmap",
      "AI and data strategy",
      "Legacy modernization",
      "Technology due diligence",
    ],
    outcomes: [
      "34% administrative overhead reduction for a national health system",
      "Full digitization across 6 regional networks serving 12M patients",
    ],
  },
  {
    id: "operations-excellence",
    title: "Operations Excellence",
    eyebrow: "04",
    description:
      "From supply chain resilience to operating model redesign, we build organizations that perform under pressure. Our operations practice specializes in high-stakes environments where delivery discipline is non-negotiable.",
    deliverables: [
      "Supply chain architecture and resilience",
      "Operating model design",
      "Procurement and sourcing strategy",
      "Lean and process improvement",
      "Net-zero transition planning",
    ],
    outcomes: [
      "42% reduction in lead times for a global manufacturer",
      "Net-zero roadmap across 14 jurisdictions for a $28B energy group",
    ],
  },
];
