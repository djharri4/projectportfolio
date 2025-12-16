import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navigation } from "@/components/navigation";
import { ThemeProvider } from "@/components/theme-provider";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "DeVonte Harris - Software Engineer Portfolio",
  description: "Full Stack Developer based in South Carolina. Building systems that scale and experiences people enjoy using.",
  keywords: ["software engineer", "full stack developer", "portfolio", "web development", "South Carolina", ".NET", "Java", "React"],
  authors: [{ name: "DeVonte Harris" }],
  openGraph: {
    title: "DeVonte Harris - Software Engineer Portfolio",
    description: "Full Stack Developer based in South Carolina. Building systems that scale and experiences people enjoy using.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <Navigation />
          <main className="min-h-screen">{children}</main>
        </ThemeProvider>
      </body>
    </html>
  );
}
