"use client";

import { useState, useTransition, useRef, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { chatAction } from "@/lib/actions";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Bot, Loader, Send, User } from "lucide-react";
import type { ChatMessage } from "@/lib/types";
import { ScrollArea } from "./ui/scroll-area";
import { cn } from "@/lib/utils";

const FormSchema = z.object({
  message: z.string().min(1, {
    message: "Message cannot be empty.",
  }),
});

export function Chatbot() {
  const [isPending, startTransition] = useTransition();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [error, setError] = useState<string | null>(null);
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      message: "",
    },
  });

  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTo({
        top: scrollAreaRef.current.scrollHeight,
        behavior: 'smooth'
      });
    }
  }, [messages]);

  function onSubmit(data: z.infer<typeof FormSchema>) {
    const userMessage: ChatMessage = {
      message_id: crypto.randomUUID(),
      role: "user",
      message_text: data.message,
      timestamp: new Date(),
      user_id: "user_1" // Replace with actual user ID from auth
    };

    setMessages((prev) => [...prev, userMessage]);
    form.reset();

    startTransition(async () => {
      setError(null);
      try {
        // Here you would typically save the userMessage to Firestore
        const history = messages.map(m => ({role: m.role, message: m.message_text}));
        const res = await chatAction({ message: data.message, history });
        const botMessage: ChatMessage = {
            message_id: crypto.randomUUID(),
            role: "bot",
            message_text: res.response,
            timestamp: new Date(),
        };
        // Here you would save the botMessage to Firestore
        setMessages((prev) => [...prev, botMessage]);
      } catch (e) {
        setError("An error occurred. Please try again.");
        console.error(e);
        // Remove the user's message if the bot fails to respond
        setMessages(prev => prev.slice(0, prev.length -1));
      }
    });
  }

  return (
    <Card className="flex flex-col h-[70vh] max-h-[70vh]">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Bot className="size-5" />
          AI Assistant
        </CardTitle>
        <CardDescription>
          Ask me anything about the data on this dashboard.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-1 overflow-hidden">
        <ScrollArea className="h-full pr-4" ref={scrollAreaRef}>
          <div className="space-y-4">
            {messages.map((msg) => (
              <div
                key={msg.message_id}
                className={cn(
                  "flex items-start gap-3",
                  msg.role === "user" ? "justify-end" : "justify-start"
                )}
              >
                {msg.role === "bot" && (
                    <div className="bg-primary text-primary-foreground rounded-full p-2">
                        <Bot className="size-5" />
                    </div>
                )}
                 <div className={cn(
                    "max-w-[75%] rounded-lg p-3 text-sm",
                    msg.role === "user"
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted"
                  )}>
                    {msg.message_text}
                  </div>
                 {msg.role === "user" && (
                    <div className="bg-muted rounded-full p-2">
                        <User className="size-5" />
                    </div>
                 )}
              </div>
            ))}
            {isPending && (
                <div className="flex items-start gap-3 justify-start">
                    <div className="bg-primary text-primary-foreground rounded-full p-2">
                        <Bot className="size-5" />
                    </div>
                    <div className="bg-muted rounded-lg p-3">
                        <Loader className="mr-2 h-4 w-4 animate-spin" />
                    </div>
                </div>
            )}
             {error && <p className="text-destructive text-center">{error}</p>}
             {messages.length === 0 && !isPending && (
                 <p className="text-muted-foreground text-center">
                    Start a conversation!
                 </p>
             )}
          </div>
        </ScrollArea>
      </CardContent>
      <CardFooter className="border-t pt-6">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="flex w-full items-center gap-2">
            <FormField
              control={form.control}
              name="message"
              render={({ field }) => (
                <FormItem className="flex-1">
                  <FormControl>
                    <Input placeholder="Type your message..." {...field} disabled={isPending} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" size="icon" disabled={isPending}>
              <Send className="h-4 w-4" />
            </Button>
          </form>
        </Form>
      </CardFooter>
    </Card>
  );
}
