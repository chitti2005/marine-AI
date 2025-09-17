import Image from "next/image";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Hand, MapPinned, MousePointer, Trash2 } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";

const mapImage = PlaceHolderImages.find((img) => img.id === "map-background");

export default function MapQueryPage() {
  return (
    <div className="flex h-[calc(100vh-5rem)] w-full flex-col gap-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-2xl font-bold tracking-tight">
          Location-Based Query
        </h1>
        <p className="text-muted-foreground">
          Select an area on the map to query all data types.
        </p>
      </div>
      <div className="grid flex-1 grid-cols-1 gap-6 lg:grid-cols-3">
        <Card className="relative col-span-1 lg:col-span-2 overflow-hidden">
          {mapImage && (
            <Image
              src={mapImage.imageUrl}
              alt={mapImage.description}
              fill
              className="object-cover"
              data-ai-hint={mapImage.imageHint}
            />
          )}
          <div className="absolute top-4 left-4 flex gap-2 rounded-lg bg-background/80 p-2 backdrop-blur-sm">
            <Button variant="secondary" size="icon">
              <Hand className="h-4 w-4" />
            </Button>
            <Button variant="default" size="icon">
              <MousePointer className="h-4 w-4" />
            </Button>
             <Button variant="secondary" size="icon">
              <MapPinned className="h-4 w-4" />
            </Button>
            <Button variant="destructive" size="icon">
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
          <div className="absolute bottom-4 right-4 flex gap-2">
            <Button>Query Selected Area</Button>
          </div>
        </Card>
        <Card className="col-span-1 flex flex-col">
          <CardHeader>
            <CardTitle>Query Results</CardTitle>
            <CardDescription>
              Unified dataset for the selected region.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex-1 overflow-hidden">
            <ScrollArea className="h-full pr-4">
              <div className="space-y-4">
                {[...Array(15)].map((_, i) => (
                  <div key={i} className="rounded-lg border p-3">
                    <div className="flex justify-between items-start">
                      <p className="font-semibold">
                        {i % 3 === 0 ? "Fisheries Sighting" : i % 3 === 1 ? "Oceanographic Reading" : "eDNA Sample"}
                      </p>
                       <Badge variant={i % 3 === 0 ? "default" : i % 3 === 1 ? "secondary" : "outline"} className="capitalize">
                         {i % 3 === 0 ? "Fisheries" : i % 3 === 1 ? "Ocean" : "Molecular"}
                       </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mt-1">
                      {i % 3 === 0 ? "Gadus morhua (Atlantic Cod)" : i % 3 === 1 ? "Temp: 15.6°C, Sal: 34.8 PSU" : "Sequence ID: MOL_5821"}
                    </p>
                    <p className="text-xs text-muted-foreground mt-2">
                      Lat: 42.3601, Lon: -71.0589
                    </p>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
