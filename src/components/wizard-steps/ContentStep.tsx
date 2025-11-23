import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { PostData } from "../PostGeneratorWizard";
import { Upload, FileImage, Target, MessageSquare, Zap } from "lucide-react";
import { useRef } from "react";
import { useState } from "react";
import { Palette } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface BasicInfoStepProps {
  data: PostData;
  onUpdate: (updates: Partial<PostData>) => void;
  onNext: () => void;
}

interface ContentStepProps {
  data: PostData;
  onUpdate: (updates: Partial<PostData>) => void;
  onNext: () => void;
}

export function ContentStep({ data, onUpdate }: ContentStepProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [customColors, setCustomColors] = useState(
    data.colorPalette || ["#1d4ed8"]
  ); // default one color

  const updateColor = (index: number, newColor: string) => {
    const updatedColors = [...customColors];
    updatedColors[index] = newColor;
    setCustomColors(updatedColors);
    onUpdate({ colorPalette: updatedColors });
  };

  const addColor = () => {
    if (customColors.length < 5) {
      const updated = [...customColors, "#000000"];
      setCustomColors(updated);
      onUpdate({ colorPalette: updated });
    }
  };

  const removeColor = (index: number) => {
    const updated = customColors.filter((_, i) => i !== index);
    setCustomColors(updated);
    onUpdate({ colorPalette: updated });
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      onUpdate({ uploadedImage: file });
    }
  };

  const callToActionSuggestions = [
    "Shop Now",
    "Learn More",
    "Get Started",
    "Sign Up Today",
    "Download Free",
    "Book Now",
    "Join Us",
    "Try It Free",
    "Contact Us",
    "Subscribe",
    "Swipe Up",
    "Click Link in Bio",
  ];
  const platforms = [
    { value: "instagram", label: "Instagram" },
    { value: "facebook", label: "Facebook" },
    { value: "twitter", label: "X/Twitter" },
    { value: "linkedin", label: "LinkedIn" },
    { value: "tiktok", label: "TikTok" },
  ];

  const sizes = [
    { value: "square", label: "Square (1:1)" },
    { value: "story", label: "Story (9:16)" },
    { value: "reel", label: "Reel (9:16)" },
    { value: "landscape", label: "Landscape (16:9)" },
    { value: "custom", label: "Custom Dimensions" },
  ];

  const postTypes = [
    { value: "text-only", label: "Text Only" },
    { value: "image-text", label: "Image + Text" },
    { value: "carousel", label: "Carousel" },
    { value: "video", label: "Video" },
  ];
  return (
    <div className="space-y-8">
      <div className="grid md:grid-cols-2 gap-6">
        {/* Platform Selection */}
        <div className="space-y-2">
          <Label
            htmlFor="platform"
            className="text-sm font-medium text-gray-700"
          >
            Post Platform *
          </Label>
          <Select
            value={data.platform}
            onValueChange={(value) => onUpdate({ platform: value })}
          >
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Choose your platform" />
            </SelectTrigger>
            <SelectContent>
              {platforms.map((platform) => (
                <SelectItem key={platform.value} value={platform.value}>
                  {platform.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Size Selection */}
        <div className="space-y-2">
          <Label htmlFor="size" className="text-sm font-medium text-gray-700">
            Post Size / Dimensions *
          </Label>
          <Select
            value={data.size}
            onValueChange={(value) => onUpdate({ size: value })}
          >
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select dimensions" />
            </SelectTrigger>
            <SelectContent>
              {sizes.map((size) => (
                <SelectItem key={size.value} value={size.value}>
                  {size.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Custom dimensions input */}
      {data.size === "custom" && (
        <div className="grid grid-cols-2 gap-4 p-4 bg-gray-50 rounded-lg">
          <div className="space-y-2">
            <Label
              htmlFor="width"
              className="text-sm font-medium text-gray-700"
            >
              Width (px)
            </Label>
            <Input
              id="width"
              type="number"
              placeholder="1080"
              className="w-full"
            />
          </div>
          <div className="space-y-2">
            <Label
              htmlFor="height"
              className="text-sm font-medium text-gray-700"
            >
              Height (px)
            </Label>
            <Input
              id="height"
              type="number"
              placeholder="1080"
              className="w-full"
            />
          </div>
        </div>
      )}

      {/* Platform-specific tips */}
      {data.platform && (
        <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
          <h4 className="font-medium text-blue-800 mb-2">
            Tips for {platforms.find((p) => p.value === data.platform)?.label}:
          </h4>
          <p className="text-sm text-blue-700">
            {data.platform === "instagram" &&
              "Instagram performs best with high-quality visuals. Square posts get good engagement, but Stories and Reels are trending."}
            {data.platform === "facebook" &&
              "Facebook favors longer-form content. Mix images with informative text for better reach."}
            {data.platform === "twitter" &&
              "Keep it concise and engaging. Visual content with short, punchy text works best."}
            {data.platform === "linkedin" &&
              "Professional tone works best. Share industry insights and thought leadership content."}
            {data.platform === "tiktok" &&
              "Vertical video content performs best. Keep it entertaining and authentic."}
          </p>
        </div>
      )}
      {/* Subject/Theme */}
      <div className="space-y-3">
        <div className="flex items-center space-x-2">
          <Target className="w-5 h-5 text-[#FF6600]" />
          <Label
            htmlFor="subject"
            className="text-lg font-medium text-gray-800"
          >
            Subject or Theme *
          </Label>
        </div>
        <Input
          id="subject"
          placeholder="e.g., Summer Sale, Motivational Quote, Product Launch"
          value={data.subject}
          onChange={(e) => onUpdate({ subject: e.target.value })}
          className="w-full text-lg p-4"
        />
        <p className="text-sm text-gray-600">
          What is your post about? This will guide the AI content generation.
        </p>
      </div>

      {/* Target Audience */}
      <div className="space-y-3">
        <div className="flex items-center space-x-2">
          <Target className="w-5 h-5 text-[#0047AB]" />
          <Label
            htmlFor="audience"
            className="text-lg font-medium text-gray-800"
          >
            Target Audience *
          </Label>
        </div>
        <Input
          id="audience"
          placeholder="e.g., Young professionals, Parents, Fitness enthusiasts"
          value={data.audience}
          onChange={(e) => onUpdate({ audience: e.target.value })}
          className="w-full text-lg p-4"
        />
        <p className="text-sm text-gray-600">
          Who are you trying to reach? This helps tailor the message and style.
        </p>
      </div>

      {/* Call to Action */}
      <div className="space-y-4">
        <div className="flex items-center space-x-2">
          <Zap className="w-5 h-5 text-green-600" />
          <Label
            htmlFor="callToAction"
            className="text-lg font-medium text-gray-800"
          >
            Call to Action
          </Label>
        </div>
        <Input
          id="callToAction"
          placeholder="e.g., Shop Now, Learn More, Sign Up"
          value={data.callToAction}
          onChange={(e) => onUpdate({ callToAction: e.target.value })}
          className="w-full text-lg p-4"
        />

        {/* CTA Suggestions */}
        <div className="space-y-2">
          <p className="text-sm text-gray-600 font-medium">
            Popular suggestions:
          </p>
          <div className="flex flex-wrap gap-2">
            {callToActionSuggestions.map((cta, index) => (
              <Button
                key={index}
                variant="outline"
                size="sm"
                onClick={() => onUpdate({ callToAction: cta })}
                className="text-xs hover:bg-purple-50 hover:border-purple-300"
              >
                {cta}
              </Button>
            ))}
          </div>
        </div>
      </div>
      <div className="space-y-4">
        <div className="flex items-center space-x-2">
          <Palette className="w-5 h-5 text-[#0047AB]" />
          <Label className="text-lg font-medium text-gray-800">
            Custom Color Palette *
          </Label>
        </div>

        <Card className="border border-gray-200">
          <CardContent className="p-4 space-y-4">
            <div className="flex flex-wrap items-center gap-4">
              {customColors.map((color, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <Input
                    type="color"
                    value={color}
                    onChange={(e) => updateColor(index, e.target.value)}
                    className="w-10 h-10 border rounded-full p-0 cursor-pointer"
                  />
                  <Button
                    variant="ghost"
                    onClick={() => removeColor(index)}
                    className="text-xs text-red-500"
                  >
                    Remove
                  </Button>
                </div>
              ))}
              {customColors.length < 5 && (
                <Button onClick={addColor} className="text-sm">
                  + Add Color
                </Button>
              )}
            </div>
            <p className="text-sm text-gray-600">
              You can choose up to 5 colors to form your custom palette.
            </p>
          </CardContent>
        </Card>
      </div>
      {/* Product Image Upload */}
      <div className="space-y-4">
        <div className="flex items-center space-x-2">
          <FileImage className="w-5 h-5 text-[#0047AB]" />
          <Label className="text-lg font-medium text-gray-800">
            Upload Product Image
          </Label>
        </div>

        <div className="flex items-center space-x-4">
          <Input
            type="file"
            accept="image/*"
            ref={fileInputRef}
            onChange={handleFileUpload}
            className="w-full"
          />
          <Button
            variant="secondary"
            onClick={() => fileInputRef.current?.click()}
            className="flex items-center space-x-2"
          >
            <Upload className="w-4 h-4" />
            <span>Choose Image</span>
          </Button>
        </div>

        {data.uploadedImage && (
          <div className="mt-4">
            <p className="text-sm text-gray-600">Preview:</p>
            <img
              src={URL.createObjectURL(data.uploadedImage)}
              alt="Uploaded"
              className="mt-2 max-w-sm rounded shadow"
            />
          </div>
        )}
      </div>

      {/* Content Summary */}
      {data.subject && data.audience && (
        <Card className="bg-[#E9ECEB] border border-purple-200">
          <CardContent className="p-6">
            <div className="flex items-center space-x-2 mb-4">
              <MessageSquare className="w-5 h-5 text-[#FF6600]" />
              <h4 className="font-medium text-[#00296B]">Content Summary</h4>
            </div>
            <div className="space-y-2 text-sm">
              <p>
                <span className="font-medium text-[#00296B]">Theme:</span>{" "}
                {data.subject}
              </p>
              <p>
                <span className="font-medium text-[#00296B]">Audience:</span>{" "}
                {data.audience}
              </p>
              {data.callToAction && (
                <p>
                  <span className="font-medium text-[#00296B]">Action:</span>{" "}
                  {data.callToAction}
                </p>
              )}
              <p>
                <span className="font-medium text-[#00296B]">Platform:</span>{" "}
                {data.platform}
              </p>
              <p>
                <span className="font-medium text-[#00296B]">Style:</span>{" "}
                {data.tone} tone with {data.colorPalette} colors
              </p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
