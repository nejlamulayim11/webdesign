import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

import StarsBackground from "@/components/ui/StarsBackground";

const inter = Inter({ subsets: ["latin"], weight: ["400", "500", "600", "700"] });

export const metadata: Metadata = {
    title: "Nejla Mulayim | Modern Web Tasarımcısı ve Geliştiricisi",
    description: "Nejla Mulayim tarafından tasarlanan ve geliştirilen modern, premium web deneyimleri.",
    openGraph: {
        title: "Nejla Mulayim | Portfolyo",
        description: "Nejla Mulayim tarafından tasarlanan ve geliştirilen modern, premium web deneyimleri.",
        type: "website",
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="tr" className="scroll-smooth">
            <body className={`${inter.className} min-h-screen relative`}>
                <StarsBackground />
                <div className="noise fixed inset-0 pointer-events-none" />

                <Navbar />
                <main className="relative z-10">{children}</main>
                <Footer />
            </body>
        </html>
    );
}
