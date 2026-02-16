"use client";

import Image from "next/image";
import { useChat } from "@ai-sdk/react";
import { TextStreamChatTransport } from "ai";
import { useState, useRef, useEffect } from "react";

export default function Home() {
  const [input, setInput] = useState("");
  const { messages, sendMessage, status } = useChat({
    transport: new TextStreamChatTransport({ api: "/api/chat" }),
  });

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start relative">
        <div className="flex w-full items-center justify-between mb-8">
          <Image
            className="dark:invert self-center sm:self-start"
            src="/next.svg"
            alt="Next.js logo"
            width={100}
            height={20}
            priority
          />
        </div>

        <div className="flex-1 w-full overflow-y-auto mb-20 space-y-4">
          {messages.length === 0 && (
            <div className="flex flex-col items-center justify-center h-full text-zinc-400">
              <p>Start a conversation with AI</p>
            </div>
          )}
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex w-full ${message.role === "user" ? "justify-end" : "justify-start"
                }`}
            >
              <div
                className={`max-w-[80%] rounded-2xl p-4 shadow-sm ${message.role === "user"
                  ? "bg-indigo-600 text-white rounded-br-none"
                  : "bg-white border border-zinc-100 text-zinc-800 dark:bg-zinc-800 dark:border-zinc-700 dark:text-zinc-100 rounded-bl-none shadow-md"
                  }`}
              >
                <div className="whitespace-pre-wrap">
                  {message.parts.map((part, i) => {
                    switch (part.type) {
                      case 'text':
                        return <span key={`${message.id}-${i}`}>{part.text}</span>;
                      default:
                        return null;
                    }
                  })}
                </div>
              </div>
            </div>
          ))}

          {(status === 'submitted' || status === 'streaming') && (
            <div className="flex justify-start w-full">
              <div className="bg-white border border-zinc-100 text-zinc-800 dark:bg-zinc-800 dark:border-zinc-700 dark:text-zinc-100 rounded-2xl rounded-bl-none p-4 shadow-md flex items-center gap-2">
                <span className="w-2 h-2 bg-zinc-400 rounded-full animate-bounce"></span>
                <span className="w-2 h-2 bg-zinc-400 rounded-full animate-bounce delay-100"></span>
                <span className="w-2 h-2 bg-zinc-400 rounded-full animate-bounce delay-200"></span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <form
          className="fixed bottom-0 left-0 right-0 flex justify-center pb-8 px-4 bg-gradient-to-t from-white via-white to-transparent dark:from-black dark:via-black"
          onSubmit={(e) => {
            e.preventDefault();
            if (!input.trim()) return;
            sendMessage({ text: input });
            setInput("");
          }}
        >
          <div className="relative w-full max-w-3xl">
            <input
              className="w-full rounded-full border border-zinc-300 bg-white px-6 py-4 shadow-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-zinc-900 dark:border-zinc-700 dark:text-white"
              value={input}
              placeholder="Send a message..."
              onChange={(e) => setInput(e.target.value)}
            />
            <button
              type="submit"
              disabled={!input.trim()}
              className="absolute right-2 top-2 rounded-full bg-indigo-600 p-2 text-white hover:bg-indigo-700 disabled:opacity-50 transition-colors shadow-sm"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12 7-7 7 7" /><path d="M12 19V5" /></svg>
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}
