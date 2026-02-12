"use client";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import { pipeline } from "@huggingface/transformers";
import {
  FileText,
  Icon,
  icons,
  Loader2,
  RotateCw,
  SparkleIcon,
  SparklesIcon,
} from "lucide-react";
import React, { useRef, useState } from "react";

export function ImageAnalysis() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isModelLoading, setIsModelLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const captionerRef = useRef<any>(null);
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setSelectedFile(file);

      const url = URL.createObjectURL(file);
      setImagePreview(url);
      setResult(null);
    }
  };
  const handleReset = () => {
    setSelectedFile(null);
    setImagePreview(null);
    setResult(null);
  };
  const handleGenerate = async () => {
    if (!imagePreview) return;

    setIsLoading(true);
    try {
      if (!captionerRef.current) {
        setIsModelLoading(true);
        captionerRef.current = await pipeline(
          "image-to-text",
          "Xenova/vit-gpt2-image-captioning",
          { device: "wasm" },
        );

        setIsModelLoading(false);
      }
      const output = await captionerRef.current(imagePreview, {
        max_new_tokens: 200,
      });

      console.log("Output:", output);

      if (Array.isArray(output) && output.length > 0) {
        const caption = (output[0] as { generated_text: string })
          .generated_text;
        setResult(caption);
      }
    } catch (error) {
      console.error("Error generating caption:", error);
      setResult("Error analyzing image.Please try again.");
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <Card className="w-145 border-0 shadow-none">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <SparklesIcon />

          <h4 className="font-bold text-[20px]">Image analysis</h4>
        </CardTitle>

        <CardAction>
          <Button variant="outline" size="icon" onClick={handleReset}>
            <RotateCw />
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent>
        <Field>
          <FieldDescription>
            Upload a food photo, and AI will detect the ingredients.
          </FieldDescription>
          <div>
            <div className="border border-gray-300 flex  gap-2 p-2 rounded-[6px]">
              <Label
                htmlFor="file-upload"
                className="cursor-pointer text-sm font-medium"
              >
                Choose File
                <span className=" text-gray-400">
                  {selectedFile ? selectedFile.name : "JPG,PNG"}
                </span>
                <Input
                  id="file-upload"
                  type="file"
                  accept=".jpg, .jpeg,.png"
                  onChange={handleFileChange}
                  className="hidden"
                />
              </Label>
            </div>
            {imagePreview && (
              <div className="pt-4">
                <img
                  src={imagePreview}
                  alt="Preveiw"
                  className="max-h-64 rounded-lg object-contain"
                />
              </div>
            )}
          </div>
        </Field>

        <CardFooter className="  mt-2 p-0">
          <div className="w-full  mt-10">
            <div className=" flex justify-end">
              <Button
                type="submit"
                onClick={handleGenerate}
                disabled={!selectedFile || isLoading}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    {isModelLoading ? "Loading model ..." : "Analyzing ..."}
                  </>
                ) : (
                  "Generate"
                )}
              </Button>
            </div>
            <div className="flex items-center">
              <FileText />
              <h4 className="font-bold text-[20px] ml-2">
                Here is the summary
              </h4>
            </div>
            <div className="mt-3">
              {isLoading ? (
                <FieldDescription className="w-full border rounded-[6px] p-2">
                  "Analyzing image . . ."
                </FieldDescription>
              ) : result ? (
                <div className="border rounded-[6px] p-2">{result}</div>
              ) : (
                <CardDescription className="pl-2">
                  "First, enter your image to recognize ingredients."
                </CardDescription>
              )}
            </div>
          </div>
        </CardFooter>
      </CardContent>
    </Card>
  );
}
