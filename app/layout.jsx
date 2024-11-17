export const metadata = {
  title: "Listing Scam Check",
  description: "Scam listings reuse photos of real homes and real agents. Check before you pay a deposit.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ font: "16px/1.6 system-ui, sans-serif" }}>{children}</body>
    </html>
  );
}
