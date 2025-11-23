import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { ArrowLeft, ArrowRight, ImageIcon } from "lucide-react";
import { BasicInfoStep } from "./wizard-steps/BasicInfoStep";
import { ContentStep } from "./wizard-steps/ContentStep";
import { PreviewStep } from "./wizard-steps/PreviewStep";

export interface PostData {
  platform: string;
  size: string;
  postType: string;
  subject: string;
  audience: string;
  tone: string;
  colorPalette: string;
  fontStyle: string;
  callToAction: string;
  language: string;
  uploadedImage?: File;
}

interface PostGeneratorWizardProps {
  onBack: () => void;
}

export function PostGeneratorWizard({ onBack }: PostGeneratorWizardProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [postData, setPostData] = useState<PostData>({
    platform: "",
    size: "",
    postType: "",
    subject: "",
    audience: "",
    tone: "",
    colorPalette: "",
    fontStyle: "",
    callToAction: "",
    language: "English",
  });

  const steps = [
    { title: "Content", component: ContentStep },
    { title: "Preview & Generate", component: PreviewStep },
  ];

  const updatePostData = (updates: Partial<PostData>) => {
    setPostData((prev) => ({ ...prev, ...updates }));
  };

  const nextStep = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const CurrentStepComponent = steps[currentStep].component;
  const progress = ((currentStep + 1) / steps.length) * 100;

  return (
    <div className="min-h-screen bg-[#E9ECEB]">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button
                variant="ghost"
                onClick={onBack}
                className="flex items-center space-x-2"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back</span>
              </Button>
            </div>

            <div className="hidden md:flex items-center space-x-4">
              {steps.map((step, index) => (
                <div
                  key={index}
                  className={`flex items-center space-x-2 px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                    index === currentStep
                      ? "bg-[#A3D3FF] text-[#00296B]"
                      : index < currentStep
                      ? "bg-[#E9ECEB] text-[#00296B]"
                      : "bg-gray-100 text-gray-500"
                  }`}
                >
                  <span
                    className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                      index === currentStep
                        ? "bg-[#FF6600] text-white"
                        : index < currentStep
                        ? "bg-[#00296B] text-white"
                        : "bg-gray-300 text-gray-600"
                    }`}
                  >
                    {index + 1}
                  </span>
                  <span>{step.title}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </header>

      {/* Progress Bar */}
      <div className="px-4 py-4 bg-white/50">
        <div className="container mx-auto">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-lg font-semibold text-gray-800">
              Step {currentStep + 1} of {steps.length}:{" "}
              {steps[currentStep].title}
            </h2>
            <span className="text-sm text-gray-600">
              {Math.round(progress)}% Complete
            </span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>
      </div>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 max-w-4xl">
        <Card className="border-0 shadow-xl bg-white/80 backdrop-blur-sm">
          <CardHeader className="text-center pb-6">
            <CardTitle className="text-2xl text-gray-800">
              {steps[currentStep].title}
            </CardTitle>
            <CardDescription className="text-gray-600">
              {currentStep === 0 &&
                "Let's start by choosing your platform and post type"}
              {currentStep === 1 && "Customize the visual style of your post"}
              {currentStep === 2 && "Define your content and messaging"}
              {currentStep === 3 &&
                "Review and generate your social media post"}
            </CardDescription>
          </CardHeader>

          <CardContent className="px-8 pb-8">
            <CurrentStepComponent
              data={postData}
              onUpdate={updatePostData}
              onNext={nextStep}
            />

            {/* Navigation */}
            <div className="flex justify-between mt-8 pt-6 border-t">
              <Button
                variant="outline"
                onClick={prevStep}
                disabled={currentStep === 0}
                className="flex items-center space-x-2"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Previous</span>
              </Button>

              {currentStep < steps.length - 1 ? (
                <Button
                  onClick={nextStep}
                  className="bg-[#0047AB]  hover:bg-[#FF6600] flex items-center space-x-2"
                >
                  <span>Next</span>
                  <ArrowRight className="w-4 h-4" />
                </Button>
              ) : (
                <Button className="bg-gradient-to-r from-green-600 to-teal-600 hover:from-green-700 hover:to-teal-700 flex items-center space-x-2">
                  <ImageIcon className="w-4 h-4" />
                  <span>Ready to Generate</span>
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
