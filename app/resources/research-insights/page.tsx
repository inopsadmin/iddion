import type { Metadata } from "next";
import ResearchInsightsPage from "./ResearchInsightsPage";

export const metadata: Metadata = {
  title: "Contract Labour Compliance Research | Iddion",
  description:
    "InOps research and insights on contract labour compliance in Indian manufacturing, including the planned study Contract Labour Compliance Gaps in 50 Indian Plants.",
  alternates: { canonical: "https://www.iddion.com/resources/research-insights" },
};

export default function Page() {
  return <ResearchInsightsPage />;
}
