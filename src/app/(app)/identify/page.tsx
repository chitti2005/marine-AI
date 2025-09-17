"use client";

import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { identifySpeciesAction } from "@/lib/actions";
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
import { ScanSearch, Bot, Loader, Upload, Image as ImageIcon, Fish } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import type { IdentifySpeciesFromOtolithOutput } from "@/ai/flows/ai-species-identification";
import Image from "next/image";

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const ACCEPTED_IMAGE_TYPES = ["image/jpeg", "image/jpg", "image/png", "image/webp"];

const FormSchema = z.object({
  otolithImage: z
    .custom<FileList>()
    .refine((files) => files?.length === 1, "Image is required.")
    .refine((files) => files?.[0]?.size <= MAX_FILE_SIZE, `Max file size is 5MB.`)
    .refine(
      (files) => ACCEPTED_IMAGE_TYPES.includes(files?.[0]?.type),
      ".jpg, .jpeg, .png and .webp files are accepted."
    ),
});

export default function IdentifyPage() {
  const [isPending, startTransition] = useTransition();
  const [result, setResult] = useState<IdentifySpeciesFromOtolithOutput | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [preview, setPreview] = useState<string | null>(null);

  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
  });

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    } else {
      setPreview(null);
    }
     // Manually trigger validation
    form.setValue("otolithImage", event.target.files as FileList);
    form.trigger("otolithImage");
  };

  async function onSubmit(data: z.infer<typeof FormSchema>) {
    const file = data.otolithImage[0];
    if (!file) return;

    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
        const imageDataUri = reader.result as string;
        startTransition(async () => {
            setResult(null);
            setError(null);
            try {
                const res = await identifySpeciesAction({ otolithImageDataUri: imageDataUri });
                setResult(res);
            } catch (e) {
                setError("An error occurred during identification. Please try again.");
                console.error(e);
            }
        });
    };
    reader.onerror = () => {
        setError("Could not read the file. Please try again.");
    };
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center gap-4">
        <ScanSearch className="size-8 text-primary" />
        <div>
          <h1 className="text-2xl font-bold tracking-tight">AI Species ID</h1>
          <p className="text-muted-foreground">
            Upload an otolith image to get AI-powered species suggestions.
          </p>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        <Card>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)}>
              <CardHeader>
                <CardTitle>Identify by Image</CardTitle>
                <CardDescription>
                  Select an image of a fish otolith. The AI will analyze it and suggest possible species.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                 <FormField
                    control={form.control}
                    name="otolithImage"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Otolith Image</FormLabel>
                        <FormControl>
                            <Input type="file" accept={ACCEPTED_IMAGE_TYPES.join(",")} onChange={handleFileChange} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                    />
                {preview && (
                  <div className="relative aspect-video w-full overflow-hidden rounded-md border">
                    <Image src={preview} alt="Image preview" fill className="object-contain" />
                  </div>
                )}
              </CardContent>
              <CardFooter>
                <Button type="submit" disabled={isPending || !form.formState.isValid}>
                  {isPending && <Loader className="mr-2 h-4 w-4 animate-spin" />}
                  Identify Species
                </Button>
              </CardFooter>
            </form>
          </Form>
        </Card>
        <Card className="flex flex-col">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bot className="size-5" />
              AI Identification Results
            </CardTitle>
            <CardDescription>
              Top species suggestions will appear here after analysis.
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
              <div className="space-y-3">
                <h3 className="font-semibold">Suggested Species IDs:</h3>
                 <ul className="space-y-2">
                  {result.suggestedSpeciesIds.map((speciesId, index) => (
                    <li key={index} className="flex items-center gap-3 rounded-md border p-3">
                      <Fish className="size-5 text-muted-foreground" />
                      <span className="font-mono">{speciesId}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              <div className="text-muted-foreground flex flex-col items-center justify-center h-full text-center">
                 <ImageIcon className="size-12 mb-4"/>
                <p>Upload an image and start identification to see results.</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
