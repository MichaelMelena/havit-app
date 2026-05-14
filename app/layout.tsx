import type { ReactNode } from "react";

export const metadata = {
  title: "Havit App",
  description: "Founding scaffold.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
