import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  ArrowRight,
  ImageIcon,
  Zap,
  Download,
  Share2,
  Palette,
  Target,
} from "lucide-react";
import { PostGeneratorWizard } from "@/components/PostGeneratorWizard";

const Index = () => {
  const [showWizard, setShowWizard] = useState(false);

  if (showWizard) {
    return <PostGeneratorWizard onBack={() => setShowWizard(false)} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-36 h-8 flex items-center justify-center">
                <img src="/180dg.png" alt="logo" />
              </div>
              <h1 className="text-xl font-bold bg-[#FF6600] bg-clip-text text-transparent">
                AION - Image Generator
              </h1>
            </div>
            <Button
              onClick={() => setShowWizard(true)}
              className="bg-[#0047AB] hover:from-purple-700 hover:to-blue-700"
            >
              Create Image <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center max-w-4xl">
          <Badge className="mb-6 bg-[#C3C9CB] text-[#00296B] hover:bg-purple-100">
            AI-Powered Social Media Image Generator
          </Badge>

          <h2 className="text-4xl md:text-6xl font-bold mb-6 bg-[#0047AB] to-teal-600 bg-clip-text text-transparent leading-tight">
            Generate Stunning Social Media Images with AI
          </h2>

          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto leading-relaxed">
            Create eye-catching, professional social media images powered by 180
            degrees. Perfect for any platform, optimized for engagement.
          </p>

          <Button
            size="lg"
            onClick={() => setShowWizard(true)}
            className="bg-[#FF6600]  hover:bg-[#0047AB] text-lg px-8 py-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
          >
            Start Creating <ImageIcon className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-16 px-4 bg-white/50">
        <div className="container mx-auto max-w-6xl">
          <h3 className="text-3xl font-bold text-center mb-12 text-gray-800">
            Powered by 180 Degrees AI
          </h3>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: <Target className="w-8 h-8 text-[#FF6600]" />,
                title: "Multi-Platform Optimization",
                description:
                  "Generate images perfectly sized for Instagram, Facebook, X/Twitter, LinkedIn, and TikTok with platform-specific formatting.",
              },
              {
                icon: <ImageIcon className="w-8 h-8 text-[#0047AB]" />,
                title: "180 Degrees of Creativity",
                description:
                  "Leverage 180 degrees AI to create professional, engaging images tailored to your brand and audience.",
              },
              {
                icon: <Palette className="w-8 h-8 text-[#FF6600]" />,
                title: "Custom Design Styles",
                description:
                  "Choose from various color palettes, font styles, and design approaches to match your brand identity perfectly.",
              },
              {
                icon: <Download className="w-8 h-8 text-[#0047AB]" />,
                title: "Instant Download",
                description:
                  "Download your generated images in high-quality PNG format, ready for immediate publishing across all platforms.",
              },
              {
                icon: <Zap className="w-8 h-8 text-[#FF6600]" />,
                title: "Smart Targeting",
                description:
                  "Define your target audience and tone for images that resonate with your specific demographic and brand voice.",
              },
              {
                icon: <Share2 className="w-8 h-8 text-[#0047AB]" />,
                title: "Quick Generation",
                description:
                  "Generate professional-quality social media images in seconds, not hours. Perfect for content creators and marketers.",
              },
            ].map((feature, index) => (
              <Card
                key={index}
                className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 bg-white/80 backdrop-blur-sm"
              >
                <CardHeader>
                  <div className="w-16 h-16 bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl flex items-center justify-center mb-4">
                    {feature.icon}
                  </div>
                  <CardTitle className="text-xl text-gray-800">
                    {feature.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-gray-600 leading-relaxed">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-[#0047AB]">
        <div className="container mx-auto text-center max-w-3xl">
          <h3 className="text-4xl font-bold text-white mb-6">
            Ready to Create Amazing Images?
          </h3>
          <p className="text-xl text-purple-100 mb-8">
            Join creators and businesses using PostCraft AI to generate engaging
            social media images with 180 degrees AI.
          </p>
          <Button
            size="lg"
            onClick={() => setShowWizard(true)}
            className="bg-white text-[#FF6600] hover:bg-gray-100 text-lg px-8 py-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
          >
            Generate Your First Image <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 bg-gray-900 text-gray-400">
        <div className="container mx-auto text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <span className="font-semibold text-white">
              AION Image Generator
            </span>
          </div>
          <p className="text-sm">© 2024 PostCraft AI. Powered by 180 degrees</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
