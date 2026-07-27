import "./globals.css";
import { Sidebar } from "@/components/Sidebar";

export const metadata = {
  title: "DevNotes - Programming Notes",
  description: "Your personal programming notes and projects",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen flex">
        <Sidebar />
        <main className="flex-1 ml-64 min-h-screen">
          <div className="max-w-7xl mx-auto px-8 py-10">{children}</div>
        </main>
      </body>
    </html>
  );
}
