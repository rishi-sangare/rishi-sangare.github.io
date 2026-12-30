import { PaperPage, paperMeta } from "@/components/site/PaperPage";

const slug = "prompt-edits-merge-gate";
export const metadata = paperMeta(slug);
export default function Page() { return <PaperPage slug={slug} />; }
