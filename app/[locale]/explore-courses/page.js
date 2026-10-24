import { getTranslations } from "next-intl/server";
import ExploreCoursesClient from "./ExploreCoursesClient";

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "explore" });

  return {
    title: t("featured_title"),
    description: t("featured_desc"),
  };
}

export default function ExploreCourses() {
  return <ExploreCoursesClient />;
}
