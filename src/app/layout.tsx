import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { EdgeStoreProvider } from "@/lib/edgestore";
import { ClerkProvider } from "@clerk/nextjs";
import "./globals.css";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
      <html lang="en">
        <body>
          <div className="layout-container">
            <Header />
            <EdgeStoreProvider>
              <div className="main-content">{children}</div>
            </EdgeStoreProvider>
            <Footer />
          </div>
        </body>
      </html>
    </ClerkProvider>
  );
}
