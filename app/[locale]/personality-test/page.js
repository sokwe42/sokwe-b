import { getTranslations } from "next-intl/server";

import Navbar from "@/components/Navbar.js";
import Footer from "@/components/Footer.js";
import TestClient from "@/components/test/TestClient.js";
import Results from "@/components/test/Results.js";
import { Link } from "@/i18n/navigation";
import { bridgeFonts } from "@/lib/fonts.js";
import { getLatestTotals, getSession } from "@/lib/session";

import "@/app/resources.css";
import "@/app/test.css";

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "test" });

  return {
    title: t("meta_title"),
    description: t("meta_desc"),
  };
}

// ?save=1   back from sign-in: save the answers kept on this device
// ?saved=1  just saved: show the "we emailed you" note
// ?retake=1 a signed-in user starting again
export default async function PersonalityTestPage({ searchParams }) {
  const { save, saved, retake } = await searchParams;
  const t = await getTranslations("test");
  const tr = await getTranslations("resources");

  const session = await getSession();
  const userId = session?.user?.id;
  const totals = userId && !save && !retake ? await getLatestTotals(userId) : null;

  return (
    <>
      <Navbar />

      <main className={`br ${bridgeFonts}`}>
        {totals ? (
          <>
            <section className="br-hero tr-hero">
              <div className="br-wrap tr-hero-row">
                <div>
                  <p className="br-crumb"><Link href="/resources">{tr("crumb_hub")}</Link> / <span aria-current="page">{t("crumb")}</span></p>
                  <h1 className="br-title tr-title">{t("result_title")}</h1>
                </div>
                <Link href="/personality-test?retake=1" className="tr-again">{t("again")}</Link>
              </div>
            </section>
            <section className="tr-body">
              <Results totals={totals} emailedTo={saved ? session.user.email : null} />
            </section>
          </>
        ) : (
          <TestClient signedIn={Boolean(userId)} saveOnLoad={Boolean(save && userId)} />
        )}
      </main>

      <Footer />
    </>
  );
}
