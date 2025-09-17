"use client";

import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { matchEdnaAction } from "@/lib/actions";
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
import { Textarea } from "@/components/ui/textarea";
import { Dna, Bot, Loader, Fish, Percent } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import type { MatchEdnaBarcodeOutput } from "@/ai/flows/edna-barcode-matching";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Progress } from "@/components/ui/progress";

const FormSchema = z.object({
  sequence: z
    .string()
    .min(10, {
      message: "eDNA sequence must be at least 10 characters.",
    })
    .regex(/^[ATCGN]+$/i, {
      message: "Sequence must only contain A, T, C, G, or N characters.",
    }),
});

export default function EdnaPage() {
  const [isPending, startTransition] = useTransition();
  const [result, setResult] = useState<MatchEdnaBarcodeOutput | null>(null);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      sequence: "",
    },
  });

  function onSubmit(data: z.infer<typeof FormSchema>) {
    startTransition(async () => {
      setResult(null);
      setError(null);
      try {
        const res = await matchEdnaAction({ sequence: data.sequence.toUpperCase() });
        setResult(res);
      } catch (e) {
        setError("An error occurred during matching. Please try again.");
        console.error(e);
      }
    });
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center gap-4">
        <Dna className="size-8 text-primary" />
        <div>
          <h1 className="text-2xl font-bold tracking-tight">eDNA Barcode Matching</h1>
          <p className="text-muted-foreground">
            Compare eDNA sequences against a reference database for species identification.
          </p>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        <Card>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)}>
              <CardHeader>
                <CardTitle>Match eDNA Sequence</CardTitle>
                <CardDescription>
                  Paste an eDNA sequence to find potential species matches and confidence scores.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <FormField
                  control={form.control}
                  name="sequence"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>eDNA Sequence (FASTA format not required)</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="e.g., ATTGG..."
                          className="h-48 font-mono"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </CardContent>
              <CardFooter>
                <Button type="submit" disabled={isPending}>
                  {isPending && <Loader className="mr-2 h-4 w-4 animate-spin" />}
                  Match Sequence
                </Button>
              </CardFooter>
            </form>
          </Form>
        </Card>
        <Card className="flex flex-col">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bot className="size-5" />
              AI Matching Results
            </CardTitle>
            <CardDescription>
              Potential species matches will be listed here.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex-1">
            {isPending ? (
               <div className="space-y-4 w-full">
                <Skeleton className="h-10 w-full" />
                <Skeleton className="h-10 w-full" />
                <Skeleton className="h-10 w-full" />
              </div>
            ) : error ? (
              <p className="text-destructive flex items-center justify-center h-full">{error}</p>
            ) : result ? (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead><Fish className="inline-block mr-2 h-4 w-4" />Species Name</TableHead>
                    <TableHead className="text-right"><Percent className="inline-block mr-2 h-4 w-4" />Confidence</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {result.speciesMatches.map((match, index) => (
                    <TableRow key={index}>
                      <TableCell className="font-medium">{match.speciesName}</TableCell>
                      <TableCell className="text-right">
                        <div className="flex items-center justify-end gap-2">
                           <span className="w-12 text-sm font-medium">{(match.matchConfidence * 100).toFixed(0)}%</span>
                           <Progress value={match.matchConfidence * 100} className="w-24 h-2" />
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            ) : (
              <p className="text-muted-foreground flex items-center justify-center h-full">
                Submit an eDNA sequence to see matching results.
              </p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
