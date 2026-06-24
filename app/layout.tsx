import { ReactNode } from "react";
import "./globals.css"; // Ensure you have this file for basic styling
import Navbar from '@/components/navbar';
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Navbar/> 
        {/* The 'children' prop is where your page content will be injected */}
        {children}
      </body>
    </html>
  );
}