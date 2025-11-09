import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ThumbsUp, Sparkles } from "lucide-react";
import Navigation from "@/components/Navigation";
import TagBubble from "@/components/TagBubble";

const Results = () => {
  const [image, setImage] = useState<string | null>(null);
  const navigate = useNavigate();

  // Mock AI predictions - in real app, these would come from an API
  const predictedTags = ["blue", "cotton", "v-neck", "summer", "casual"];
  const predictedPrice = "$49.99";

  useEffect(() => {
    const savedImage = localStorage.getItem("uploadedImage");
    if (!savedImage) {
      navigate("/upload");
    } else {
      setImage(savedImage);
    }
  }, [navigate]);

  const handleRateClick = () => {
    navigate("/feedback");
  };

  if (!image) return null;

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="container mx-auto px-4 pt-32 pb-20">
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="text-center space-y-4 animate-fade-in">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-muted border border-border">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-muted-foreground">AI Analysis Complete</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold">
              AI Predictions
            </h1>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <Card className="p-6 shadow-soft animate-scale-in">
              <img
                src={image}
                alt="Uploaded clothing"
                className="w-full rounded-lg"
              />
            </Card>

            <div className="space-y-6 animate-slide-up">
              <Card className="p-6 shadow-soft">
                <h2 className="text-2xl font-bold mb-4">Predicted Tags</h2>
                <div className="flex flex-wrap gap-3">
                  {predictedTags.map((tag, index) => (
                    <TagBubble key={tag} tag={tag} index={index} />
                  ))}
                </div>
              </Card>

              <Card className="p-6 shadow-soft bg-gradient-card">
                <h2 className="text-2xl font-bold mb-2">Predicted Price</h2>
                <div className="text-5xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                  {predictedPrice}
                </div>
              </Card>

              <Card className="p-6 shadow-soft bg-muted/30">
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Predictions are generated using AI-powered image analysis.
                </p>
              </Card>

              <Button
                onClick={handleRateClick}
                size="lg"
                className="w-full shadow-soft hover:shadow-hover transition-all duration-300"
              >
                <ThumbsUp className="w-5 h-5 mr-2" />
                Give Feedback
              </Button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Results;
