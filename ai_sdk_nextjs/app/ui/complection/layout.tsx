import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI Completion Portal - Antigravity",
  description: "An elegant interactive interface for generating text completions using state-of-the-art AI models.",
};

export default function CompletionLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
