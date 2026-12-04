import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";
import AppProviders from "@/components/auth/AppProviders";
export const metadata = { title: "SmartSpend", description: "Personal finance dashboard" };
export default function RootLayout({ children }) {
  return <html lang="en"><body><AuthProvider><AppProviders>{children}</AppProviders></AuthProvider></body></html>;
}
