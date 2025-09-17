"use client";

import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { harmonizeSpeciesAction } from "@/lib/actions";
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
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { BookCheck, Bot, CheckCircle, Loader, Percent } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import type { HarmonizeSpeciesNamesOutput } from "@/ai/flows/harmonize-species-names";

const FormSchema = z.object({
  speciesName: z.string().min(3, {
    message: "Species name must be at least 3 characters.",
  }),
});

export default function HarmonizePage() {
  const [isPending, startTransition] = useTransition();
  const [result, setResult] = useState<HarmonizeSpeciesNamesOutput | null>(null);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      speciesName: "",
    },
  });

  function onSubmit(data: z.infer<typeof FormSchema>) {
    startTransition(async () => {
      setResult(null);
      setError(null);
      try {
        const res = await harmonizeSpeciesAction(data);
        setResult(res);
      } catch (e) {
        setError("An error occurred. Please try again.");
        console.error(e);
      }
    });
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center gap-4">
        <BookCheck className="size-8 text-primary" />
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Data Harmonization</h1>
          <p className="text-muted-foreground">
            Automatically match species names to their official taxonomy ID.
          </p>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        <Card>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)}>
              <CardHeader>
                <CardTitle>Harmonize Species Name</CardTitle>
                <CardDescription>
                  Enter a species name from any dataset to find its corresponding
                  ID in the master taxonomy.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <FormField
                  control={form.control}
                  name="speciesName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Species Name</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., 'Cod, Atlantic'" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </CardContent>
              <CardFooter>
                <Button type="submit" disabled={isPending}>
                  {isPending && <Loader className="mr-2 h-4 w-4 animate-spin" />}
                  Harmonize
                </Button>
              </CardFooter>
            </form>
          </Form>
        </Card>
        <Card className="flex flex-col">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bot className="size-5" />
              AI Harmonization Result
            </CardTitle>
            <CardDescription>
              The matched species ID and confidence score will appear here.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex-1 flex items-center justify-center">
            {isPending ? (
              <div className="space-y-4 w-full">
                <Skeleton className="h-8 w-3/4" />
                <Skeleton className="h-8 w-1/2" />
              </div>
            ) : error ? (
              <p className="text-destructive">{error}</p>
            ) : result ? (
              <div className="w-full space-y-4">
                <div>
                  <h3 className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                    <CheckCircle className="text-accent" />
                    Matched Species ID
                  </h3>
                  <p className="text-lg font-mono bg-muted p-2 rounded-md mt-1">{result.speciesId}</p>
                </div>
                 <div>
                  <h3 className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                    <Percent />
                    Confidence Score
                  </h3>
                  <p className="text-lg font-semibold mt-1">{ (result.confidenceScore * 100).toFixed(0) }%</p>
                </div>
              </div>
            ) : (
              <p className="text-muted-foreground">
                Submit a species name to see the result.
              </p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
