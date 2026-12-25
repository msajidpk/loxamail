import Header from "@/components/marketing/Header";
import Footer from "@/components/marketing/Footer";
import { managedPathMetadata } from "@/lib/seo-store";
import SeoPageExtras from "@/components/seo/SeoPageExtras";
import JsonLd from "@/components/seo/JsonLd";
import { websiteJsonLd } from "@/lib/seo";
import HomeV2 from "./home-v2";

export async function generateMetadata() {
  return managedPathMetadata("/");
}

export default function HomePage() {
  return (
    <>
      <JsonLd data={websiteJsonLd} />
      <Header />
      <SeoPageExtras path="/" />
      <HomeV2 />
      <Footer />
    </>
  );
}
