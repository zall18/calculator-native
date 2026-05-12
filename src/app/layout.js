
import "./globals.css";

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className="w-full h-full"
    >
      <body className="h-full w-1/3 border mx-auto my-2 rounded">{children}</body>
    </html>
  );
}
