import { Poppins, Great_Vibes } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import CustomCursor from "@/components/CustomCursor";
import ScrollProgress from "@/components/ScrollProgress";
import BackgroundBlobs from "@/components/BackgroundBlobs";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const greatVibes = Great_Vibes({
  variable: "--font-signature",
  subsets: ["latin"],
  weight: ["400"],
});

export const metadata = {
  title: "Sanyam Verma — Full-Stack Developer & CSE Student",
  description:
    "Portfolio of Sanyam Verma — Full-Stack Developer specializing in MERN stack, Java, and modern web technologies. B.Tech CSE student at Lovely Professional University.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <body
        className={`${poppins.variable} ${greatVibes.variable} antialiased`}
      >
        <CustomCursor />
        <ScrollProgress />
        <BackgroundBlobs />
        <Navbar />
        {children}
      </body>
    </html>
  );
}
