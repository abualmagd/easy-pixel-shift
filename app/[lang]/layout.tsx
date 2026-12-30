import { notFound } from "next/navigation";
import SiteShell from "../src/components/siteShell";
import { getDictionary, hasLocale } from "./dictioneries";

export async function generateStaticParams() {
  return [{ lang: "ar" }, { lang: "fr" }];
}

export default async function Layout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}>) {
  const lang = (await params).lang;
  if (!hasLocale(lang)) notFound();
  const dic = await getDictionary(lang);

  return (
    <div lang={lang} dir={lang === "ar" ? "rtl" : "ltr"} className="min-h-screen">
      <SiteShell dic={dic}>{children}</SiteShell>
    </div>
  );
}
