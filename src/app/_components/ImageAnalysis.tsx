"use client";

import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { RotateCw } from "lucide-react";

export function ImageAnalysis1() {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [preview, setPreview] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const url = URL.createObjectURL(file);
    setPreview(url);
  };

  const handleReset = () => {
    // preview устгах
    setPreview(null);

    // file input reset
    if (inputRef.current) {
      inputRef.current.value = "";
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Image analysis</CardTitle>

        <CardAction>
          <Button variant="outline" onClick={handleReset}>
            <RotateCw />
          </Button>
        </CardAction>
      </CardHeader>

      <CardContent className="space-y-4">
        <Input
          ref={inputRef}
          id="picture"
          type="file"
          accept="image/jpeg, image/png"
          className="hidden"
          onChange={handleFileChange}
        />

        <label htmlFor="picture">
          <Button variant="outline" asChild>
            <span>JPG, PNG</span>
          </Button>
        </label>

        {preview && (
          <img
            src={preview}
            alt="Preview"
            className="max-h-64 rounded-md border object-contain"
          />
        )}
      </CardContent>
    </Card>
  );
}
