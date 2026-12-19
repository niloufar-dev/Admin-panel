import { Inter } from "next/font/google";
import "./globals.css";
import ThemeProvider from "@/components/shared/ThemeProvider/ThemeProvider";
import { Toaster } from "sonner";


const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});




export const metadata = {
  title: "TaskFlow | Project Management",
  description: "Manage projects and team tasks with TaskFlow.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
       suppressHydrationWarning
      className={`${inter.className} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <ThemeProvider>
          {children}
        </ThemeProvider>
        <Toaster richColors closeButton />
      
      </body>
    </html>
  );
}
