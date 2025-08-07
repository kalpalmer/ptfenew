import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import useAuth from "../stores/useAuth";
import { useAuthMode } from "../stores/useAuthMode";
import HeaderHome from "./header/HeaderHome";
import Head from "next/head";
import Cookies from "js-cookie";
import Footer from "../components/layouts/footer";


export default function LayoutHome({ title, description, image, children }) {
  const [isForApps, setForApps] = useState(true);
  const [modals, setModals] = useState(false);
  const { query } = useRouter();
  const { logout } = useAuth((state) => state);
  const { setTokenReset } = useAuthMode((state) => state);
  const { profile } = useAuth((state) => state);

  useEffect(() => {
    if (query.v !== "m" && sessionStorage.getItem("v") !== "m") {
      setForApps(false);
    } else if (query.v === "m") {
      sessionStorage.setItem("v", "m");
      setForApps(true);
    }

    if (!Cookies.get("token")) {
      const doLogout = async () => {
        await logout();
      };

      if (typeof profile !== "undefined") {
        if (profile.hasOwnProperty("expireIn")) {
          setTokenReset(true);
          setModals(true);
        } else {
          setTokenReset(false);
          setModals(false);
        }
      } else {
        setTokenReset(false);
        setModals(false);
      }

      doLogout();
    } else {
      if (setTokenReset(false)) {
        setModals(false);
      }
    }
  }, [query]);

  return (
    <>
      <Head>
        <title>Propertree Id</title>

        {/* FACEBOOK META TAG */}
        <meta property="og:title" content={`Gethome - ${title}`} name="description" />
        <meta property="og:description" content={description} name="description" />
        <meta
          property="og:image"
          content={image || "https://gethome.id/favicon/android-chrome-512x512.png"}
          name="description"
        />
        <meta property="og:type" content="website" name="description" />
        <meta property="og:updated_time" content={Date.now()} name="description" />

        {/* TWITTER META TAG */}
        <meta name="twitter:title" content={`Gethome - ${title}`} />
        <meta name="twitter:description" content={description} description={description} />
        <meta name="twitter:card" content="summary_large_image" description="Large Image" />
        <meta property="twitter:domain" content="gethome.id" description="Gethome.id" />
        <meta
          name="twitter:image"
          content={image || "https://gethome.id/favicon/android-chrome-512x512.png"}
          description="Image Twitter"
        />
      </Head>

      <HeaderHome
        isForApps={isForApps}
     
      />
      <section
        className={`min-h-screen flex flex-col  transition-all delay-300 ${
          !isForApps ? "md:pt-16 pt-8" : ""
        }`}
      >
        <main className="grow">{children}</main>
        <Footer/>
      </section>
    </>
  );
}
