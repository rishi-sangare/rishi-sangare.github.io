import { Story } from "@/components/site/Story";
import { steps } from "@/data/story";
import attention from "@/story/data/attention.json";

export default function Home() {
  return <main><Story engine="home" steps={steps.map((s) => ({ ...s, still: `/stills/home-${s.id}.webp` }))} screens={125} questions={attention.map((d) => d.q)} /></main>;
}
