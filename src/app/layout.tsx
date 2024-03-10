import { Inter } from "next/font/google";
import type { Metadata } from "next";

import Header from "./(root)/header/header";
import Footer from "./(root)/footer/footer";
import "../../shared/styles/styles.css"
import AppPaths from "./contants/paths";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Personal Website",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="main-page">
        {/* <header className='py-6'>
            <nav className='container flex items-center justify-between'>
              <ul>
                <li>
                  <Link href='/'>Home</Link>
                  <Link href='/blog'>Blog</Link>
                  <Link href='/about'>About</Link>
                  <Link href='/resume'>Resume</Link>
                </li>
              </ul>
            </nav>
          </header> */}
        <Header />

        <main>{children}</main>

        <Footer />
      </body>
    </html>
  );
}
