import { Site } from "@/components/site/Site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("gu", "home");

export default function Page() {
  return <Site lang="gu" page="home" />;
}
