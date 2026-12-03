import "./globals.css";
import { TransactionProvider } from "@/context/TransactionContext";
import { BudgetProvider } from "@/context/BudgetContext";
import AppShell from "@/components/layout/AppShell";

export const metadata = {
  title: "SmartSpend",
  description: "Personal finance dashboard",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <TransactionProvider>
          <BudgetProvider>
            <AppShell>{children}</AppShell>
          </BudgetProvider>
        </TransactionProvider>
      </body>
    </html>
  );
}
