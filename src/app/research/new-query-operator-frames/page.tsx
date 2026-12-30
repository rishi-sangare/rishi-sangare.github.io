import { PaperPage, paperMeta } from "@/components/site/PaperPage";

const slug = "new-query-operator-frames";
export const metadata = paperMeta(slug);
export default function Page() { return <PaperPage slug={slug} />; }
