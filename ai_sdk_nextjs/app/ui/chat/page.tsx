"use client";

import { useEffect, useRef } from "react";
import { useChat } from "@ai-sdk/react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { AlertCircle } from "lucide-react";

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const formSchema = z.object({
  message: z.string().min(1, "Message cannot be empty."),
});

type FormValues = z.infer<typeof formSchema>;

export default function ChatPage() {
  const { messages, sendMessage, status, error, stop } = useChat();
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      message: "",
    },
  });

  const onSubmit = (values: FormValues) => {
    sendMessage({ text: values.message });
    form.reset();
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, status]);

  const isGenerating = status === "submitted" || status === "streaming";

  return (
    <div className="flex flex-col w-full max-w-md py-24 mx-auto px-4 stretch">
      {/* Error Alert */}
      {error && (
        <div className="flex gap-2.5 bg-rose-500/10 border border-rose-500/20 text-rose-600 dark:text-rose-400 p-3 rounded-xl text-xs items-center mb-4">
          <AlertCircle className="w-4 h-4 shrink-0 text-rose-500" />
          <span className="font-semibold">Error:</span>
          <p className="truncate flex-1">{error.message}</p>
        </div>
      )}

      {/* Message List */}
      <div className="flex flex-col gap-4 flex-1 pb-20">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex flex-col max-w-[85%] ${
              message.role === "user" ? "self-end items-end" : "self-start items-start"
            }`}
          >
            <div className="text-[11px] text-zinc-400 dark:text-zinc-500 font-semibold mb-1">
              {message.role === "user" ? "You" : "AI"}
            </div>
            <div
              className={`p-3 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap select-text ${
                message.role === "user"
                  ? "bg-blue-500 text-white rounded-tr-none shadow-md"
                  : "bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 rounded-tl-none border border-zinc-200 dark:border-zinc-700"
              }`}
            >
              {message.parts.map((part, index) => {
                switch (part.type) {
                  case "text":
                    return <span key={`${message.id}-${index}`}>{part.text}</span>;
                  default:
                    return null;
                }
              })}
            </div>
          </div>
        ))}

        {/* Streaming Loader */}
        {isGenerating && (
          <div className="flex flex-col max-w-[85%] self-start items-start animate-pulse">
            <div className="text-[11px] text-zinc-400 dark:text-zinc-500 font-semibold mb-1">
              AI
            </div>
            <div className="p-3 rounded-2xl rounded-tl-none bg-zinc-100 dark:bg-zinc-800 text-zinc-500 text-xs flex gap-1 items-center border border-zinc-200 dark:border-zinc-700">
              <span className="w-1.5 h-1.5 rounded-full bg-zinc-400 animate-bounce" style={{ animationDelay: "0ms" }} />
              <span className="w-1.5 h-1.5 rounded-full bg-zinc-400 animate-bounce" style={{ animationDelay: "150ms" }} />
              <span className="w-1.5 h-1.5 rounded-full bg-zinc-400 animate-bounce" style={{ animationDelay: "300ms" }} />
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input Form Pinned to Bottom */}
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="fixed bottom-0 w-full max-w-md mx-auto left-0 right-0 p-4 bg-zinc-50 dark:bg-zinc-950 border-t border-zinc-200 dark:border-zinc-800 shadow-lg z-10"
        >
          <div className="flex gap-2 items-start">
            <div className="flex-1">
              <FormField
                control={form.control}
                name="message"
                render={({ field }) => (
                  <FormItem className="grid gap-0">
                    <FormControl>
                      <Input
                        id="chat-input"
                        placeholder="How can I help you?"
                        className="w-full bg-white dark:bg-zinc-800 border-zinc-300 dark:border-zinc-700 focus-visible:ring-blue-500/30 transition-all rounded-lg"
                        {...field}
                        disabled={isGenerating && status !== "streaming"}
                      />
                    </FormControl>
                    <FormMessage className="text-rose-500 text-xs mt-1 absolute" />
                  </FormItem>
                )}
              />
            </div>

            {isGenerating ? (
              <Button
                id="stop-button"
                type="button"
                onClick={stop}
                className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition-colors cursor-pointer shrink-0"
              >
                Stop
              </Button>
            ) : (
              <Button
                id="send-button"
                type="submit"
                disabled={status !== "ready"}
                className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition-colors disabled:opacity-50 disabled:pointer-events-none cursor-pointer shrink-0"
              >
                Send
              </Button>
            )}
          </div>
        </form>
      </Form>
    </div>
  );
}
