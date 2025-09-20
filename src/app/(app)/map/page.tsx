
"use client";

import React, { useEffect, useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Hand, MapPinned, MousePointer, Trash2 } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { useJsApiLoader, GoogleMap, Marker } from "@react-google-maps/api";
import { collection, getDocs, GeoPoint } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { Skeleton } from "@/components/ui/skeleton";

const mapContainerStyle = {
  width: "100%",
  height: "100%",
};

interface MapMarker {
    id: string;
    lat: number;
    lng: number;
    label: string;
}

export default function MapQueryPage() {
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

  const { isLoaded } = useJsApiLoader({
    id: 'google-map-script',
    googleMapsApiKey: apiKey || ""
  });

  const [center, setCenter] = useState({ lat: 20.5937, lng: 78.9629 });
  const [zoom, setZoom] = useState(4);
  const [markers, setMarkers] = useState<MapMarker[]>([]);

  useEffect(() => {
    if (typeof window !== "undefined" && navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
            setCenter({ lat: pos.coords.latitude, lng: pos.coords.longitude });
            setZoom(8);
        },
        () => {}
      );
    }
  }, []);

  useEffect(() => {
    async function loadMarkers() {
      if (!db) {
        console.log("Firestore not available");
        return;
      }
      try {
        const snap = await getDocs(collection(db, "fisheries_data"));
        const docs = snap.docs
          .map(d => {
            const data = d.data();
            const location = data.location as GeoPoint | undefined;
            if (!location?.latitude || !location?.longitude) return null;
            return {
              id: d.id,
              lat: location.latitude,
              lng: location.longitude,
              label: data.species_name || ""
            };
          })
          .filter((m): m is MapMarker => m !== null);
        setMarkers(docs);
      } catch (error) {
        console.error("Error loading markers from Firestore:", error);
      }
    }
    loadMarkers();
  }, []);


  if (!apiKey || apiKey === 'your_api_key_here') {
    return (
      <div className="flex h-full w-full items-center justify-center rounded-lg border bg-card p-4">
        <p className="text-center text-destructive">
          Google Maps API key is missing or invalid. <br />
          Please add <code className="bg-muted px-1 py-0.5 rounded-sm">NEXT_PUBLIC_GOOGLE_MAPS_API_KEY</code> to your <code className="bg-muted px-1 py-0.5 rounded-sm">.env</code> file and restart your server.
        </p>
      </div>
    );
  }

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
          {isLoaded ? (
            <GoogleMap
              mapContainerStyle={mapContainerStyle}
              center={center}
              zoom={zoom}
              options={{
                mapTypeId: 'satellite',
              }}
            >
              {markers.map(m => <Marker key={m.id} position={{ lat: m.lat, lng: m.lng }} />)}
            </GoogleMap>
          ) : (
             <Skeleton className="h-full w-full" />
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
                        {i % 3 === 0
                          ? "Fisheries Sighting"
                          : i % 3 === 1
                          ? "Oceanographic Reading"
                          : "eDNA Sample"}
                      </p>
                      <Badge
                        variant={
                          i % 3 === 0
                            ? "default"
                            : i % 3 === 1
                            ? "secondary"
                            : "outline"
                        }
                        className="capitalize"
                      >
                        {i % 3 === 0
                          ? "Fisheries"
                          : i % 3 === 1
                          ? "Ocean"
                          : "Molecular"}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mt-1">
                      {i % 3 === 0
                        ? "Gadus morhua (Atlantic Cod)"
                        : i % 3 === 1
                        ? "Temp: 15.6°C, Sal: 34.8 PSU"
                        : "Sequence ID: MOL_5821"}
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
