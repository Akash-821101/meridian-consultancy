export interface TeamMember {
  name: string;
  title: string;
  bio: string;
  tenure: string;
}

export const team: TeamMember[] = [
  {
    name: "Jonathan Ashby",
    title: "Managing Partner",
    bio: "Former McKinsey senior partner with 25 years advising FTSE 100 and Fortune 500 boards on strategy and transformation across financial services and energy.",
    tenure: "Founded 2003",
  },
  {
    name: "Dr. Priya Nair",
    title: "Partner, Financial Advisory",
    bio: "Oxford-trained economist and former Goldman Sachs MD. Leads our financial advisory practice with a focus on sovereign wealth and alternative asset allocation.",
    tenure: "Partner since 2009",
  },
  {
    name: "Marcus Okafor",
    title: "Partner, Digital & Technology",
    bio: "Previously CTO at a $6B fintech and Principal at Bain Digital. Architects enterprise technology transformations from strategy through delivery.",
    tenure: "Partner since 2015",
  },
  {
    name: "Elena Vasquez",
    title: "Partner, Operations",
    bio: "Supply chain and operations specialist with 18 years rebuilding operational infrastructure for multinationals in manufacturing, retail, and healthcare.",
    tenure: "Partner since 2017",
  },
];
