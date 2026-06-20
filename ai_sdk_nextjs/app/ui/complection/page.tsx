"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import {
  Sparkles,
  Bot,
  Terminal,
  Copy,
  Check,
  Send,
  AlertCircle,
  RefreshCw,
  ArrowRight,
  Info,
} from "lucide-react";

import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const formSchema = z.object({
  prompt: z
    .string()
    .min(3, "Prompt must be at least 3 characters long.")
    .max(1000, "Prompt must not exceed 1000 characters."),
});

type FormValues = z.infer<typeof formSchema>;

export default function CompletionPage() {
  const [completion, setCompletion] = useState(""); // AI response
  const [isLoading, setIsLoading] = useState(false); // loading flag
  const [error, setError] = useState<string | null>(null); // error message
  const [copied, setCopied] = useState(false); // copy indicator

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      prompt: "",
    },
  });

  const onSubmit = async (values: FormValues) => {
    setIsLoading(true);
    setError(null);
    setCompletion("");

    try {
      const response = await fetch("/api/completion", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: values.prompt }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Something went wrong");
      }

      setCompletion(data.text);
    } catch (error) {
      console.error("Error:", error);
      setError(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again.",
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = async () => {
    if (!completion) return;
    try {
      await navigator.clipboard.writeText(completion);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy text: ", err);
    }
  };

  const handleSampleClick = (sampleText: string) => {
    form.setValue("prompt", sampleText, { shouldValidate: true });
  };

  const samplePrompts = [
    "Write a short, engaging description for a futuristic anti-gravity hoverboard.",
    "Explain quantum computing to a high schooler in 3 simple paragraphs.",
    "Draft a professional email pitching a new AI-powered code assistant.",
  ];

  return (
    <div className="min-h-screen w-full bg-slate-950 bg-[radial-gradient(ellipse_at_top,var(--tw-gradient-stops))] from-slate-900 via-indigo-950/40 to-slate-950 text-slate-100 flex flex-col items-center justify-center py-12 px-4 sm:px-6 relative overflow-hidden">
      {/* Decorative Glow Elements */}
      <div className="absolute top-[-20%] left-[-10%] w-125 h-125 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-10%] w-125 h-125 bg-violet-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="w-full max-w-2xl bg-white/5 border border-white/10 backdrop-blur-xl rounded-2xl shadow-2xl p-6 sm:p-8 flex flex-col gap-8 relative z-10">
        {/* Header Section */}
        <div className="flex flex-col gap-2 border-b border-white/5 pb-6">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-indigo-500/10 rounded-xl border border-indigo-500/20 text-indigo-400 animate-pulse">
              <Sparkles className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight bg-linear-to-r from-white via-slate-200 to-indigo-400 bg-clip-text text-transparent">
                Chat Completions
              </h1>
              <p className="text-xs text-slate-400 font-medium">
                Powered by Advanced Text Generation Models
              </p>
            </div>
          </div>
        </div>

        {/* Input Form Section */}
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="flex flex-col gap-4"
          >
            <FormField
              control={form.control}
              name="prompt"
              render={({ field }) => (
                <FormItem className="gap-1.5">
                  <FormLabel className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Prompt Input
                  </FormLabel>
                  <FormControl>
                    <div className="relative group">
                      <Input
                        id="prompt-input"
                        placeholder="e.g. Write a tagline for a coffee brand..."
                        className="pr-12 py-6 bg-slate-900/60 border-slate-800 text-slate-100 placeholder:text-slate-500 focus-visible:ring-indigo-500/30 transition-all rounded-xl"
                        {...field}
                        disabled={isLoading}
                      />
                      <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center">
                        <Terminal className="w-4 h-4 text-slate-600 group-focus-within:text-indigo-400 transition-colors" />
                      </div>
                    </div>
                  </FormControl>
                  <FormDescription className="text-[11px] text-slate-500">
                    Submit your query to receive a completion from the AI.
                  </FormDescription>
                  <FormMessage className="text-rose-400 text-xs font-medium" />
                </FormItem>
              )}
            />

            <Button
              id="submit-button"
              type="submit"
              disabled={isLoading}
              className="py-5 bg-linear-to-r from-indigo-500 via-purple-500 to-violet-600 hover:from-indigo-600 hover:to-violet-700 text-white font-medium shadow-lg shadow-indigo-500/10 active:scale-[0.98] transition-all rounded-xl flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:pointer-events-none"
            >
              {isLoading ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  Generating Completion...
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  Generate
                </>
              )}
            </Button>
          </form>
        </Form>

        {/* Error Alert */}
        {error && (
          <div className="flex gap-3 bg-rose-500/10 border border-rose-500/20 text-rose-300 p-4 rounded-xl text-sm items-start animate-in fade-in slide-in-from-top-2 duration-200">
            <AlertCircle className="w-5 h-5 shrink-0 text-rose-400" />
            <div className="flex flex-col gap-1">
              <span className="font-semibold">Generation Failed</span>
              <p className="text-rose-300/80 leading-relaxed text-xs">
                {error}
              </p>
            </div>
          </div>
        )}

        {/* Loading Indicator */}
        {isLoading && (
          <div className="flex flex-col gap-4 p-6 rounded-xl bg-slate-900/30 border border-white/5 animate-pulse">
            <div className="flex items-center gap-2 text-indigo-400 text-xs font-semibold tracking-wider uppercase">
              <Bot className="w-4 h-4 animate-bounce" />
              <span>AI is thinking</span>
              <div className="flex gap-1 items-center ml-1">
                <span
                  className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-bounce"
                  style={{ animationDelay: "0ms" }}
                />
                <span
                  className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-bounce"
                  style={{ animationDelay: "150ms" }}
                />
                <span
                  className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-bounce"
                  style={{ animationDelay: "300ms" }}
                />
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <div className="h-3 bg-slate-800 rounded w-5/6" />
              <div className="h-3 bg-slate-800 rounded w-full" />
              <div className="h-3 bg-slate-800 rounded w-4/6" />
            </div>
          </div>
        )}

        {/* Output Section */}
        {completion && !isLoading && (
          <div className="flex flex-col gap-3 animate-in fade-in zoom-in-95 duration-300">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-emerald-400 text-xs font-semibold tracking-wider uppercase">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                <span>Generated Output</span>
              </div>
              <Button
                id="copy-button"
                variant="outline"
                size="sm"
                onClick={handleCopy}
                className="h-7 px-2.5 text-xs border-slate-800 text-slate-400 hover:text-slate-200 hover:bg-slate-900 rounded-lg flex items-center gap-1.5 cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </Button>
            </div>
            <div className="w-full p-5 rounded-xl bg-slate-900/60 border border-slate-800 text-slate-200 text-sm leading-relaxed overflow-auto max-h-87.5 whitespace-pre-wrap select-text selection:bg-indigo-500/30 selection:text-white">
              {completion}
            </div>
          </div>
        )}

        {/* Sample Prompts Section */}
        {!completion && !isLoading && (
          <div className="flex flex-col gap-3 border-t border-white/5 pt-6">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
              <Info className="w-3.5 h-3.5" />
              Need inspiration? Try a sample prompt
            </span>
            <div className="flex flex-col gap-2">
              {samplePrompts.map((prompt, index) => (
                <button
                  key={index}
                  onClick={() => handleSampleClick(prompt)}
                  className="w-full text-left p-3 text-xs text-slate-400 hover:text-indigo-300 bg-slate-900/40 hover:bg-indigo-950/20 border border-slate-900 hover:border-indigo-900/40 transition-all rounded-xl flex items-center justify-between group cursor-pointer"
                >
                  <span className="truncate pr-4">{prompt}</span>
                  <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity shrink-0 text-indigo-400" />
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
