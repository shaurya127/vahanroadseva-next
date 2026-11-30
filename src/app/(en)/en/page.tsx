import { Site } from "@/components/site/Site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("en", "home");

export default function Page() {
  return <Site lang="en" page="home" />;
}
