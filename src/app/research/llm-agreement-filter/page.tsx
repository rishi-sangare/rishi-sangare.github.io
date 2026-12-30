import { PaperPage, paperMeta } from "@/components/site/PaperPage";

const slug = "llm-agreement-filter";
export const metadata = paperMeta(slug);
export default function Page() { return <PaperPage slug={slug} />; }
