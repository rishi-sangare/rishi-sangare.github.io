import { PaperPage, paperMeta } from "@/components/site/PaperPage";

const slug = "file-names-in-issues";
export const metadata = paperMeta(slug);
export default function Page() { return <PaperPage slug={slug} />; }
