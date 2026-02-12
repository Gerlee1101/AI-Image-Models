import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ImageAnalysis } from "./Image-analysis";
import { ImageAnalysis1 } from "./ImageAnalysis";
import { IngredientRecognition } from "./Ingredient-recognition";
import { ImageCreator } from "./Image-creator";
import { Chat } from "@google/genai";
import ChatWidget from "./ChatWidget";

export function Section1() {
  return (
    <div className="w-full flex justify-center ">
      <div className="w-145 pt-10 ">
        <Tabs defaultValue="Image creator" className="w-100">
          <TabsList>
            <TabsTrigger value="Image analysis">Image analysis</TabsTrigger>
            <TabsTrigger value="Ingredient recognition">
              Ingredient recognition
            </TabsTrigger>
            <TabsTrigger value="Image creator">Image creator</TabsTrigger>
          </TabsList>
          <TabsContent value="Image analysis">
            <ImageAnalysis />
          </TabsContent>
          <TabsContent value="Ingredient recognition">
            <IngredientRecognition />
          </TabsContent>
          <TabsContent value="Image creator">
            <ImageCreator />
          </TabsContent>
        </Tabs>
      </div>
      <ChatWidget />
    </div>
  );
}
