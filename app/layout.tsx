
import "./globals.css";

export const metadata = {
  title: "911.flowstake",
  description: "Professional Trading Platform",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
