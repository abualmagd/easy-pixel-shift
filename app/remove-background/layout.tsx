import type { Metadata } from "next";
import SiteShell from "@/app/src/components/siteShell";

export const metadata: Metadata = {
  title: "Remove Image Background Online | Easy Pixel Shift",
  description:
    "Remove an image background in your browser and download a transparent PNG. Your image stays on your device.",
  alternates: { canonical: "https://easypixelshift.com/remove-background" },
};

export default function RemoveBackgroundLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <SiteShell>{children}</SiteShell>;
}
