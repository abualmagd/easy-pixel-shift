import Navbar from "./navbar";
import MyFooter from "./footer";

type SiteShellProps = {
  children: React.ReactNode;
  dic?: Parameters<typeof Navbar>[0]["dic"];
};

export default function SiteShell({ children, dic }: SiteShellProps) {
  return (
    <>
      <Navbar dic={dic} />
      {children}
      <MyFooter dic={dic} />
    </>
  );
}
