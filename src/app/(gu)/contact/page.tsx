import { Site } from "@/components/site/Site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("gu", "contact");

export default function Page() {
  return <Site lang="gu" page="contact" />;
}
