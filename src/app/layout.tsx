import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Pavan Kumar Salkineni | Data, Analytics & AI Systems Engineer",
  description:
    "Engineering portfolio of Pavan Kumar Salkineni — idempotent ETL/ELT pipelines, dbt & BigQuery anomaly detection, stateful AI systems, and containerized cloud infrastructure.",
  openGraph: {
    title: "Pavan Kumar Salkineni | Data, Analytics & AI Systems Engineer",
    description:
      "Idempotent data pipelines, statistical anomaly detection, schema-validated AI platforms, and cloud infrastructure case studies.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased dark scroll-smooth">
      <body className="min-h-full flex flex-col bg-zinc-950 text-zinc-50 selection:bg-indigo-500/30 selection:text-indigo-200">
        {children}
      </body>
    </html>
  );
}
