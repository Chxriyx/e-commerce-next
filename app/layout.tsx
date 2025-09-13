import { GeistSans } from "geist/font/sans";
import "./globals.css";
import { NextUIProvider } from "@nextui-org/react";
import Header from "@/components/common/navigation/Header";
import Footer from "@/components/common/Footer";
import { Providers } from "./providers";
import { GoogleTagManager } from '@next/third-parties/google';
import { CurrencyProvider } from '../components/common/CurrencyContex';
import { ToastContainer} from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const defaultUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata = {
  metadataBase: new URL(defaultUrl),
  title: "Prince2.org - Accredited PRINCE2® Training & Certification",
  description: "Advance your project management skills with our accredited PRINCE2® training courses. Get certified online with expert-led classes designed for professionals. Start learning today!",
};


export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={GeistSans.className}>
      <head>
        <GoogleTagManager gtmId="GTM-W5Z5W749" />
      </head>
      <body>
        <CurrencyProvider>
          <Providers>
            <Header />
            <ToastContainer
              position="top-right"
              autoClose={5000}
              pauseOnHover
              
            />
            <main>{children}</main>
            <Footer />
          </Providers>
        </CurrencyProvider>
      </body>
    </html>
  );
}
