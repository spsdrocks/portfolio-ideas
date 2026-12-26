import { Inter } from "next/font/google";
import "./styles/variables.globals.css";
import "./styles/globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata = {
  title: "Simon Duke",
};

export default function RootLayout({ children }) {

  return (
    <html lang="en" className={inter.variable}>
      <body>
        {children}
      </body>
    </html>
  );
}
