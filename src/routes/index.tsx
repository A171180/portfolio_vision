import { createFileRoute } from "@tanstack/react-router";
import { Experience } from "@/components/Experience";

const title = "Aditya Sharma";
const description =
  "Portfolio of Aditya Sharma, a Computer Science student building interactive web experiences and AI-driven ideas.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return <Experience />;
}
