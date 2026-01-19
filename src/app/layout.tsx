import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ClerkProvider } from "@clerk/nextjs";
import { Navigation } from "@/components/navigation";
import "./globals.scss";

const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
});

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
});

export const metadata: Metadata = {
    title: "Otherside News",
    description: "News from different parts of the world.",
};
console.log(process.env.DATABASE_URL, "-----------------------------------------")
export default function RootLayout({
    children,
}: Readonly<{
  children: React.ReactNode;
}>) {
    return (
        <ClerkProvider>
            <html lang="en" className={`html root`}>
                <body className={`${geistSans.variable} ${geistMono.variable} body`}>
                    <Navigation />
                    {children} 
                </body>
            </html>
        </ClerkProvider>
    );
}
