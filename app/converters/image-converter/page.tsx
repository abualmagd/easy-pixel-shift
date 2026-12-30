import type { Metadata } from "next";
import ImageConverterContainer from "../../src/components/imageConverterContainer";
import ImageFeature from "../../src/components/imageFeatureComponent";
import ImageFormatGuide from "../../src/components/imageFormatGuide";
import ImageLinks from "../../src/components/imageLinks";
import FileLinks from "../../src/components/fileLinks";
import { BlogComponent } from "@/app/src/components/blogComponent";
import { siteLink } from "@/app/src/const";
import { DataSecure } from "@/app/src/components/data";
import ComparisonSection from "@/app/src/components/cmpare";
import { GlobalMain } from "@/app/src/components/Main";

export const metadata: Metadata = {
  title: "Online Image Converter | JPG, PNG, WebP, SVG & ICO",
  description:
    "Convert common image formats in your browser. Compare JPEG, PNG, WebP, SVG and ICO features before choosing an output format.",
  alternates: { canonical: siteLink },
  openGraph: {
    title: "Online Image Converter | Easy Pixel Shift",
    description:
      "Convert common image formats in your browser and learn about transparency, image quality and icon compatibility.",
    type: "website",
    url: siteLink,
    images: [
      {
        url: `${siteLink}/eps-logo-easy-pixel-shift.jpeg`,
        width: 1200,
        height: 630,
        alt: "Easy Pixel Shift image converter",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Online Image Converter | Easy Pixel Shift",
    description:
      "Convert common image formats in your browser with practical format guidance.",
    images: [`${siteLink}/eps-logo-easy-pixel-shift.jpeg`],
  },
};

export default function Page() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <GlobalMain>
        <ImageConverterContainer
          title="Image converter"
          slogan="Choose an image, select a supported output format, and convert it in your browser."
          from=""
          to=""
        />
        <ImageFeature />
        <ImageFormatGuide />
        <ImageLinks />
        <FileLinks />
        <DataSecure />
        <ComparisonSection />
        <BlogComponent />
      </GlobalMain>
    </div>
  );
}
