import "./globals.css";

export const metadata = {
  title: "Lattapol Premprasopchok • Portfolio",
  description: "Portfolio ของ Lattapol — ผลงาน, โปรเจกต์, และช่องทางติดต่อ",
};

export default function RootLayout({ children }) {
  return (
    <html lang="th">
      <body>{children}</body>
    </html>
  );
}
