export interface CaseStudy {
  id: string;
  title: string;
  client: string;
  sector: string;
  type: string;
  year: string;
  description: string;
  metrics: { value: string; label: string }[];
  tags: string[];
}

export const caseStudies: CaseStudy[] = [
  {
    id: "global-banking-revenue",
    title: "Revenue Restructuring",
    client: "Global Banking Group",
    sector: "Financial Services",
    type: "Strategy",
    year: "2023",
    description:
      "Architected a revenue diversification strategy for a Tier-1 European bank navigating post-regulatory compression, delivering $840M in incremental value within 18 months.",
    metrics: [
      { value: "$840M", label: "Value Delivered" },
      { value: "18mo", label: "Engagement" },
    ],
    tags: ["Financial Services", "Strategy"],
  },
  {
    id: "national-health-digital",
    title: "Digital Transformation",
    client: "National Health System",
    sector: "Healthcare",
    type: "Digital",
    year: "2022",
    description:
      "Led the end-to-end digitization of a national health system serving 12M patients, reducing administrative overhead by 34% and improving care delivery benchmarks across all 6 regional networks.",
    metrics: [
      { value: "34%", label: "Cost Reduction" },
      { value: "12M", label: "Patients Served" },
    ],
    tags: ["Healthcare", "Digital"],
  },
  {
    id: "energy-net-zero",
    title: "Net-Zero Transition Strategy",
    client: "Energy Conglomerate",
    sector: "Energy",
    type: "Operations",
    year: "2023",
    description:
      "Developed the 10-year transition roadmap for a $28B energy conglomerate, balancing carbon neutrality commitments with investor return obligations across 14 operating jurisdictions.",
    metrics: [
      { value: "$28B", label: "Revenue Base" },
      { value: "14", label: "Jurisdictions" },
    ],
    tags: ["Energy", "Operations"],
  },
  {
    id: "retailer-omnichannel",
    title: "Omnichannel Pivot",
    client: "Global Retailer",
    sector: "Retail",
    type: "Strategy",
    year: "2022",
    description:
      "Redesigned the go-to-market architecture of a Fortune 100 retailer, enabling a 60% increase in online revenue contribution while maintaining premium brand positioning across all touchpoints.",
    metrics: [
      { value: "+60%", label: "Online Revenue" },
      { value: "F100", label: "Client Scale" },
    ],
    tags: ["Retail", "Strategy"],
  },
  {
    id: "sovereign-wealth-portfolio",
    title: "Portfolio Restructuring",
    client: "Sovereign Wealth Fund",
    sector: "Public Sector",
    type: "Financial",
    year: "2021",
    description:
      "Advised a $120B sovereign wealth fund on portfolio rebalancing post-commodity cycle, implementing an alternative asset allocation strategy that yielded 11.2% annualized returns.",
    metrics: [
      { value: "$120B", label: "AUM" },
      { value: "11.2%", label: "Annualized Return" },
    ],
    tags: ["Public Sector", "Financial"],
  },
  {
    id: "manufacturing-supply-chain",
    title: "Supply Chain Resilience",
    client: "Global Manufacturer",
    sector: "Manufacturing",
    type: "Operations",
    year: "2023",
    description:
      "Redesigned the end-to-end supply chain architecture for a multinational manufacturer, cutting lead times by 42% and reducing single-source dependencies from 67% to under 20% of critical components.",
    metrics: [
      { value: "42%", label: "Lead Time Reduction" },
      { value: "3x", label: "Supplier Diversification" },
    ],
    tags: ["Manufacturing", "Operations"],
  },
];
