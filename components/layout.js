import Consent from "./consent.tsx";

export default function Layout({ children }) {
  return (
    <>
      <main>{children}</main>
      <Consent />
    </>
  );
}
