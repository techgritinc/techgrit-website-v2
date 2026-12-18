import { getHomeData } from "@/cms/api/home";
import SiteAnnouncementStrip from "./SiteAnnouncementStrip";

/** Webinar announcement shown on every page. Content = the homepage hero badge in Strapi (request-cached). */
export default async function SiteAnnouncement() {
  const badge = (await getHomeData())?.hero?.badge;
  if (!badge) return null;
  return <SiteAnnouncementStrip badge={badge} />;
}
