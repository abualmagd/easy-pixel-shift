import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Converter from "@/app/src/components/converterContainer";
import FileLinks from "@/app/src/components/fileLinks";
import ImageLinks from "@/app/src/components/imageLinks";
import { myDocumentLinks } from "@/app/src/const";
import { baseFileMetadataTemplate } from "@/app/src/metatags";
import FFeature from "@/app/src/components/fFeatures";
import { DataSecure } from "@/app/src/components/data";
import FormatDef from "@/app/src/components/FormatDef";
import ComparisonSection from "@/app/src/components/cmpare";
import { BlogComponent } from "@/app/src/components/blogComponent";
import { GlobalMain } from "@/app/src/components/Main";

type Props = {
  params: Promise<{ path: string }>;
};

export async function generateStaticParams() {
  return myDocumentLinks.map((item) => ({
    path: item.link.split("/")[1],
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { path } = await params;
  const conversion = myDocumentLinks.find((item) => item.link === `/${path}`);
  if (!conversion) return {};

  const [from, to] = path.split("-to-");
  return baseFileMetadataTemplate(from, to);
}

export default async function Page({ params }: Props) {
  const { path } = await params;
  const conversion = myDocumentLinks.find((item) => item.link === `/${path}`);
  if (!conversion) notFound();

  const [from, to] = path.split("-to-");

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <GlobalMain>
        <Converter
          title={`Convert ${from.toUpperCase()} to ${to.toUpperCase()}`}
          slogan={`Convert a ${from.toUpperCase()} file to ${to.toUpperCase()} in your browser. Review the format notes below before downloading the result.`}
          from={from}
          to={to}
        />
        <FFeature from={from} to={to} />
        <FileLinks />
        <ImageLinks />
        <DataSecure />
        <FormatDef from={from} to={to} />
        <ComparisonSection />
        <BlogComponent />
      </GlobalMain>
    </div>
  );
}
