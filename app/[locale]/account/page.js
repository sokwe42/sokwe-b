import { getTranslations } from "next-intl/server";

import Navbar from "@/components/Navbar.js";
import Footer from "@/components/Footer.js";
import SignInForm from "@/components/test/SignInForm.js";
import { Link } from "@/i18n/navigation";
import { signOut } from "@/auth";
import { bridgeFonts } from "@/lib/fonts.js";
import { getSession } from "@/lib/session";

import "@/app/resources.css";
import "@/app/test.css";

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "account" });

  return {
    title: t("meta_title"),
    robots: { index: false },
  };
}

// Also the Auth.js sign-in, "check your email" and error page (see auth.ts).
export default async function AccountPage({ params, searchParams }) {
  const { locale } = await params;
  const { check, error } = await searchParams;
  const t = await getTranslations("account");
  const session = await getSession();

  async function doSignOut() {
    "use server";
    await signOut({ redirectTo: `/${locale}` });
  }

  return (
    <>
      <Navbar />

      <main className={`br ${bridgeFonts}`}>
        <section className="tq-dark">
          <div className="br-wrap tq-gate">
            <div className="tq-gate-copy">
              <h1 className="br-title tq-gate-title">{session ? t("title") : t("sign_in_title")}</h1>
              {session ? (
                <>
                  <p className="br-hero-lede">{t("signed_in_as", { email: session.user.email ?? "" })}</p>
                  <div className="br-actions">
                    <Link className="br-btn" href="/personality-test">{t("test_link")}</Link>
                    <Link className="tr-again" href="/resources">{t("resources_link")}</Link>
                  </div>
                </>
              ) : (
                <>
                  <p className="br-hero-lede">{t("sign_in_lede")}</p>
                  {check && <p className="tq-msg" role="status">{t("check_email")}</p>}
                  {error && <p className="tq-msg tq-msg-error" role="alert">{t("error")}</p>}
                </>
              )}
            </div>

            {session ? (
              <form action={doSignOut}>
                <button type="submit" className="tq-back tq-signout">{t("sign_out")}</button>
              </form>
            ) : (
              <SignInForm redirectTo={`/${locale}/account`} />
            )}
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
