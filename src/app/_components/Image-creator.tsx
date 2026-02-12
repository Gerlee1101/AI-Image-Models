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
import { Image, Loader2, RotateCw, SparklesIcon } from "lucide-react";
import { useRef, useState } from "react";
import { pipeline } from "@huggingface/transformers";

export function ImageCreator() {
  const [prompt, setPrompt] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null); // image URL
  const [isModelLoading, setIsModelLoading] = useState(false);
  const captionerRef = useRef<any>(null);
  const handleReset = () => {
    setPrompt("");
    setResult(null);
  };
  const handleGenerate = async () => {
    setIsLoading(true);
    try {
      const res = await fetch("/api/image-generator", {
        method: "POST",
        body: JSON.stringify({ prompt }),
      });
      const blob = await res.blob();
      setResult(URL.createObjectURL(blob));
    } catch (error) {
      console.log("Error generating caption:", error);
    } finally {
      setIsLoading(false);
    }
  };
  // if (!prompt.trim()) return;

  // setIsLoading(true);
  // try {
  //   if (!captionerRef.current) {
  //     setIsModelLoading(true);
  //     captionerRef.current = await pipeline(
  //       "text-to-image" as any,
  //       "Xenova/stable-diffusion-2-1",
  //       { device: "wasm" },
  //     );

  //     setIsModelLoading(false);
  //   }
  //     const output = await captionerRef.current(prompt, {
  //       num_inference_steps: 25,
  //       guidance_scale: 7.5,
  //     });

  //     console.log("Output:", output);

  //     const imageUrl = URL.createObjectURL(output);
  //     setResult(imageUrl);
  //   } catch (error) {
  //     console.error("Error generating caption:", error);
  //     setResult("Error analyzing image.Please try again.");
  //   } finally {
  //     setIsLoading(false);
  //   }
  // };
  return (
    <Card className="w-145 border-0 shadow-none">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <SparklesIcon />

          <h4 className="font-bold text-[20px]">Food image creator </h4>
        </CardTitle>

        <CardAction>
          <Button variant="outline">
            <RotateCw />
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent>
        <Field>
          <FieldDescription>
            What food image do you want? Describe it briefly.
          </FieldDescription>
          <textarea
            id="picture"
            placeholder="Орц тодорхойлох"
            className="w-full h-40 rounded-[5px] p-2 border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
          />
        </Field>

        <CardFooter className="  mt-2 p-0">
          <div className="w-full  mt-10">
            <div className=" flex justify-end">
              <Button
                type="submit"
                onClick={handleGenerate}
                disabled={!prompt || isLoading}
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
              <Image />
              <h4 className="font-bold text-[20px] ml-2">Result</h4>
            </div>
            <div className="mt-3">
              {isLoading ? (
                <FieldDescription className="w-full  p-2">
                  "Working on your image just wait for moment"
                </FieldDescription>
              ) : result ? (
                <img
                  src={result}
                  alt="Generated food"
                  className="mt-3 rounded-lg w-full"
                />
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
