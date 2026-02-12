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
import { FileText, Loader2, RotateCw, SparklesIcon } from "lucide-react";
import { ReactNode, useRef, useState } from "react";
import { pipeline } from "@huggingface/transformers";
import ReactMarkdown from "react-markdown";

export function IngredientRecognition() {
  const [ingredientText, setIngredientText] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [isModelLoading, setIsModelLoading] = useState(false);
  const captionerRef = useRef<any>(null);
  // const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  //   if (e.target.files && e.target.files[0]) {
  //     const file = e.target.files[0];
  //     setIngredientText(file);

  //     setResult(null);
  //   }
  // };
  const handleReset = () => {
    setIngredientText("");
    setResult(null);
  };

  const handleGenerate = async () => {
    if (!ingredientText.trim()) return;

    setIsLoading(true);
    try {
      if (!captionerRef.current) {
        setIsModelLoading(true);
        captionerRef.current = await pipeline(
          "text-generation",
          "onnx-community/Qwen2.5-0.5B-Instruct",
          { device: "wasm" },
        );
        setIsModelLoading(false);
      }

      const prompt = `<|im_start|>system
You are a strict ingredient extractor. 
Rules:
1. NO conversational text (No "Sure", No "Here is the list").
2. Output ONLY the ingredients.
3. Every ingredient must start with a bullet point and be in **bold**.
<|im_end|>
<|im_start|>user
Extract ingredients from: "I made a sandwich with two slices of whole grain bread, organic peanut butter, and a sliced banana."
<|im_end|>
<|im_start|>assistant
**whole grain bread**
**organic peanut butter**
**banana**
<|im_end|>
<|im_start|>user
Extract ingredients from: "${ingredientText}"
<|im_end|>
<|im_start|>assistant
`;

      const output = await captionerRef.current(prompt, {
        max_new_tokens: 200,
        temperature: 0.1, // Бага утга өгвөл илүү оновчтой хариулна
      });

      if (Array.isArray(output) && output.length > 0) {
        let fullText = output[0].generated_text;
        // Prompt-ыг хариултаас салгаж авах (Qwen-д зориулсан slice)
        const cleanResult = fullText.replace(prompt, "").trim();
        setResult(cleanResult);
      }
    } catch (error) {
      console.error("Error generating ingredients:", error);
      setResult("Error analyzing text. Please try again.");
    } finally {
      setIsLoading(false);
      setIsModelLoading(false);
    }
  };
  return (
    <Card className="w-145 border-0 shadow-none">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <SparklesIcon />

          <h4 className="font-bold text-[20px]">Ingredient Recognition </h4>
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
            Describe the food, and AI will detect the ingredients.
          </FieldDescription>
          {/* <Input
            id="picture"
            type="text"
            placeholder="Орц тодорхойлох"
            className="w-full  rounded-[5px] h-20"
          /> */}
          <textarea
            id="picture"
            placeholder="Орц тодорхойлох"
            className="w-full h-40 rounded-[5px] p-2 border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring"
            value={ingredientText}
            onChange={(e) => setIngredientText(e.target.value)}
          />
        </Field>

        <CardFooter className="  mt-2 p-0">
          <div className="w-full ">
            <div className="w-full  mt-10">
              <div className=" flex justify-end">
                <Button
                  type="submit"
                  onClick={handleGenerate}
                  disabled={!ingredientText || isLoading}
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
                  Identified Ingredients
                </h4>
              </div>
              <div className="mt-3">
                {isLoading ? (
                  <FieldDescription className="w-full  p-2">
                    "Working on your image just wait for moment"
                  </FieldDescription>
                ) : result ? (
                  <div className="border rounded-[6px] p-2">
                    <ReactMarkdown
                      components={{
                        strong: ({ children }) => (
                          <span className="font-bold mb-1">• {children}</span>
                        ),
                      }}
                    >
                      {result}
                    </ReactMarkdown>
                  </div>
                ) : (
                  <CardDescription className="pl-2">
                    "First, enter your image to recognize ingredients."
                  </CardDescription>
                )}
              </div>
            </div>
            {/* <div className="flex items-center">
              <FileText />
              <h4 className="font-bold text-[20px] ml-2">
                Identified Ingredients
              </h4>
            </div>
            <CardDescription>
              First, enter your text to recognize an ingredients.
            </CardDescription> */}
          </div>
        </CardFooter>
      </CardContent>
    </Card>
  );
}
