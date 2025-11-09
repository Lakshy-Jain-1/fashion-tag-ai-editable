import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Upload as UploadIcon, Image as ImageIcon } from "lucide-react";
import Navigation from "@/components/Navigation";
import { toast } from "sonner";

const Upload = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const navigate = useNavigate();

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setSelectedImage(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    } else {
      toast.error("Please upload an image file (JPG, PNG, GIF)");
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 10 * 1024 * 1024) {
        toast.error("File size must be less than 10MB");
        return;
      }
      const reader = new FileReader();
      reader.onload = (e) => {
        setSelectedImage(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleViewResults = () => {
    if (selectedImage) {
      localStorage.setItem("uploadedImage", selectedImage);
      navigate("/results");
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="container mx-auto px-4 pt-32 pb-20">
        <div className="max-w-3xl mx-auto space-y-8 animate-fade-in">
          <div className="text-center space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold">
              Upload Clothing Image
            </h1>
            <p className="text-xl text-muted-foreground">
              Drag and drop or select an image to get instant AI predictions
            </p>
          </div>

          <Card className="p-8 shadow-soft">
            <div
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              className={`relative border-2 border-dashed rounded-xl p-12 transition-all duration-300 ${
                isDragging
                  ? "border-primary bg-primary/5 scale-105"
                  : "border-border bg-muted/30 hover:border-primary/50"
              }`}
            >
              <input
                type="file"
                accept="image/*"
                onChange={handleFileSelect}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              />
              
              <div className="flex flex-col items-center gap-4 text-center">
                {selectedImage ? (
                  <>
                    <img
                      src={selectedImage}
                      alt="Selected"
                      className="max-h-64 rounded-lg shadow-soft"
                    />
                    <p className="text-sm text-muted-foreground">
                      Click to change image
                    </p>
                  </>
                ) : (
                  <>
                    <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                      <UploadIcon className="w-8 h-8 text-primary" />
                    </div>
                    <div>
                      <p className="text-lg font-medium">
                        Drop your image here or click to browse
                      </p>
                      <p className="text-sm text-muted-foreground mt-2">
                        Supports JPG, PNG, GIF (max 10MB)
                      </p>
                    </div>
                  </>
                )}
              </div>
            </div>

            {selectedImage && (
              <Button
                onClick={handleViewResults}
                size="lg"
                className="w-full mt-6 shadow-soft hover:shadow-hover transition-all duration-300"
              >
                <ImageIcon className="w-5 h-5 mr-2" />
                View Results
              </Button>
            )}
          </Card>
        </div>
      </main>
    </div>
  );
};

export default Upload;
