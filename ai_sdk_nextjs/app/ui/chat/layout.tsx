import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI Chat Assistant - Antigravity",
  description: "An elegant interactive interface for real-time conversation with state-of-the-art AI reasoning models.",
};

export default function ChatLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
