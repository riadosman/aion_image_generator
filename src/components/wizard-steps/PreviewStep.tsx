import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PostData } from "../PostGeneratorWizard";
import {
  Download,
  Share2,
  RefreshCw,
  Sparkles,
  ImageIcon,
  Key,
} from "lucide-react";
import { toast } from "sonner";

interface PreviewStepProps {
  data: PostData;
  onUpdate: (updates: Partial<PostData>) => void;
  onNext: () => void;
}

export function PreviewStep({ data }: PreviewStepProps) {
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => {
        const base64 = (reader.result as string).split(",")[1]; // Remove data:image/...;base64,
        resolve(base64);
      };
      reader.onerror = (error) => reject(error);
    });
  };

  const generateImagePrompt = () => {
    const sizeText =
      data.size === "square"
        ? "1:1 aspect ratio"
        : data.size === "story"
        ? "vertical 9:16 aspect ratio"
        : data.size === "landscape"
        ? "horizontal 16:9 aspect ratio"
        : "1:1 aspect ratio";

    return `Create a ${data.tone} social media post image for ${data.platform}. 
    Subject: ${data.subject}. 
    Target audience: ${data.audience}. 
    Style: ${data.fontStyle} typography with ${
      data.colorPalette
    } color palette. 
    ${data.callToAction ? `Include call to action: ${data.callToAction}` : ""}
    Format: ${sizeText}, high quality, modern design, eye-catching for social media.
    Make it visually appealing and professional. Don't use any text in image. and Use the attached image as product image.`;
  };

  const generateImage = async () => {
    setIsGenerating(true);

    try {
      const prompt = generateImagePrompt();
      console.log("Generating image with prompt:", prompt);

      // ✅ Combine prompt and image into the same 'parts' array
      const parts: any[] = [{ text: prompt }];

      if (data.uploadedImage) {
        const base64 = await fileToBase64(data.uploadedImage);
        parts.push({
          inlineData: {
            mimeType: data.uploadedImage.type,
            data: base64,
          },
        });
      }

      const contents = [{ parts }];
      console.log("Contents:");
      console.log(contents);

      const response = await fetch(
        "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash-preview-image-generation:generateContent",
        {
          method: "POST",
          headers: {
            "x-goog-api-key": import.meta.env.VITE_GOOGLE_API_KEY,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            contents,
            generationConfig: {
              responseModalities: ["TEXT", "IMAGE"],
            },
          }),
        }
      );

      if (!response.ok) {
        const errorText = await response.text();
        console.error("API Error:", errorText);
        throw new Error(`API Error: ${response.status} - ${errorText}`);
      }

      const result = await response.json();
      console.log("API Response:", result);

      // 🔍 Find image base64 in response
      let imageData = null;
      if (result.candidates?.[0]?.content?.parts) {
        for (const part of result.candidates[0].content.parts) {
          if (part.inlineData?.data) {
            imageData = part.inlineData.data;
            break;
          }
        }
      }

      if (imageData) {
        setGeneratedImage(`data:image/png;base64,${imageData}`);
        toast.success("Image generated successfully!");
      } else {
        throw new Error("No image data received from API");
      }
    } catch (error) {
      console.error("Error generating image:", error);
      toast.error(
        `Failed to generate image: ${
          error instanceof Error ? error.message : "Unknown error"
        }`
      );
    } finally {
      setIsGenerating(false);
    }
  };

  const downloadImage = () => {
    if (!generatedImage) return;

    const link = document.createElement("a");
    link.href = generatedImage;
    link.download = `postcraft-${data.platform}-${Date.now()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast.success("Image downloaded!");
  };

  return (
    <div className="space-y-8">
      {/* Post Configuration Preview */}
      <Card className="overflow-hidden">
        <CardHeader className="bg-[#0047AB] text-white">
          <CardTitle className="flex items-center justify-between">
            <span>Image Generation Settings</span>
            <Badge variant="secondary" className="bg-white/20 text-white">
              {data.platform} • {data.size}
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <div className="grid md:grid-cols-2 gap-4 text-sm">
            <div>
              <span className="font-medium text-[#00296B]">Subject:</span>{" "}
              {data.subject}
            </div>
            <div>
              <span className="font-medium text-[#00296B]">Audience:</span>{" "}
              {data.audience}
            </div>
            {data.callToAction && (
              <div>
                <span className="font-medium text-[#00296B]">CTA:</span>{" "}
                {data.callToAction}
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Generate Image Button */}
      {!generatedImage && (
        <div className="text-center">
          <Button
            onClick={generateImage}
            size="lg"
            className="bg-[#0047AB] hover:bg-[#FF6600] px-8 py-4 text-lg"
          >
            {isGenerating ? (
              <>
                <RefreshCw className="w-5 h-5 mr-2 animate-spin" />
                Generating Image...
              </>
            ) : (
              <>
                <ImageIcon className="w-5 h-5 mr-2" />
                Generate AI Image
              </>
            )}
          </Button>
        </div>
      )}

      {/* Generated Image Display */}
      {generatedImage && (
        <Card className="overflow-hidden">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>Generated Image</span>
              <div className="flex space-x-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={generateImage}
                  disabled={isGenerating}
                >
                  <RefreshCw className="w-4 h-4 mr-1" />
                  Regenerate
                </Button>
              </div>
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="bg-gradient-to-br from-gray-100 to-gray-200 p-8 flex items-center justify-center">
              <div className="max-w-lg w-full">
                <img
                  src={generatedImage}
                  alt="Generated social media post"
                  className="w-full h-auto rounded-lg shadow-2xl"
                />
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Download Actions */}
      {generatedImage && (
        <div className="flex flex-wrap gap-4 justify-center">
          <Button
            size="lg"
            onClick={downloadImage}
            className="bg-green-600 hover:bg-green-700"
          >
            <Download className="w-5 h-5 mr-2" />
            Download Image
          </Button>
          <Button
            size="lg"
            variant="outline"
            onClick={generateImage}
            disabled={isGenerating}
          >
            <RefreshCw className="w-5 h-5 mr-2" />
            Generate New
          </Button>
        </div>
      )}

      {/* Image Generation Tips */}
      <Card className="bg-gradient-to-br from-blue-50 to-purple-50 border border-blue-200">
        <CardContent className="p-6">
          <div className="flex items-center space-x-2 mb-4">
            <Sparkles className="w-5 h-5 text-[#0047AB]" />
            <h4 className="font-medium text-blue-800">Image Generation Tips</h4>
          </div>
          <ul className="space-y-2 text-sm text-blue-700">
            <li>
              • Be specific about your subject and target audience for better
              results
            </li>
            <li>
              • The AI will automatically optimize for your chosen platform and
              dimensions
            </li>
            <li>• Try different tone settings to get varied visual styles</li>
            <li>
              • Color palette preferences will influence the overall image
              aesthetic
            </li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
