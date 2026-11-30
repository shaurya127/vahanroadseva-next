import { Site } from "@/components/site/Site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("hi", "about");

export default function Page() {
  return <Site lang="hi" page="about" />;
}
