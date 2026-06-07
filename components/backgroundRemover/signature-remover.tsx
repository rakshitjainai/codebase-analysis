"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Upload, Download, Trash2, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { removeBackground } from "@imgly/background-removal";

export function SignatureRemover() {
  const [image, setImage] = useState<string | null>(null);
  const [processedImage, setProcessedImage] = useState<string | null>(null);
  const [processing, setProcessing] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast({
        title: "Invalid file type",
        description: "Please upload an image file.",
        variant: "destructive",
      });
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      setImage(event.target?.result as string);
      setProcessedImage(null);
    };
    reader.readAsDataURL(file);
  };

  const handleRemoveBackground = async () => {
    if (!image) {
      console.error("No image selected");
      return;
    }

    setProcessing(true);
    try {
      // Convert base64 to blob
      const response = await fetch(image);
      const blob = await response.blob();

      // Process the image using background-removal-js
      const processedBlob = await removeBackground(blob, {
        debug: false,
        progress: (progress) => {
          console.log("Progress:", progress);
        },
      });

      // Convert processed blob to URL
      const processedUrl = URL.createObjectURL(processedBlob);
      setProcessedImage(processedUrl);

      toast({
        title: "Success",
        description: "Background removed successfully!",
      });
    } catch (error) {
      console.error("Error removing background:", error);
      toast({
        title: "Error",
        description:
          error instanceof Error
            ? error.message
            : "An unexpected error occurred. Please try again.",
        variant: "destructive",
      });
    } finally {
      setProcessing(false);
    }
  };

  const handleDownload = () => {
    if (!processedImage) return;

    const link = document.createElement("a");
    link.href = processedImage;
    link.download = "signature-transparent.png";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleReset = () => {
    setImage(null);
    setProcessedImage(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <Card className="w-full max-w-4xl mx-auto">
      <CardContent className="p-6 space-y-6 pt-6">
        {!image ? (
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-12 text-center w-full max-w-md aspect-square flex flex-col items-center justify-center mx-auto ">
            <Upload className="h-12 w-12 text-gray-400 mb-4" />
            <p className="text-sm text-gray-600 mb-2">
              Upload your signature image
            </p>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleUpload}
              id="signature-upload"
            />
            <Button asChild variant="outline">
              <label htmlFor="signature-upload">Choose File</label>
            </Button>
          </div>
        ) : (
          <div
            className={`flex justify-center ${
              processedImage ? "flex-col sm:flex-row" : ""
            } gap-4`}
          >
            <div className="relative w-full max-w-md aspect-square mx-auto">
              <Image
                src={image || "/placeholder.svg"}
                alt="Signature"
                fill
                className="object-contain rounded-lg"
              />
              {processedImage && (
                <div className="absolute top-2 left-2 bg-black bg-opacity-50 text-white px-2 py-1 rounded">
                  Original
                </div>
              )}
              {!processedImage && (
                <Button
                  variant="destructive"
                  size="icon"
                  className="absolute top-2 right-2"
                  onClick={handleReset}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              )}
            </div>
            {processedImage && (
              <div className="relative w-full max-w-md aspect-square mx-auto">
                <Image
                  src={processedImage || "/placeholder.svg"}
                  alt="Processed Signature"
                  fill
                  className="object-contain rounded-lg"
                  unoptimized
                />
                <div className="absolute top-2 left-2 bg-black bg-opacity-50 text-white px-2 py-1 rounded">
                  Processed
                </div>
                <Button
                  variant="destructive"
                  size="icon"
                  className="absolute top-2 right-2"
                  onClick={handleReset}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            )}
          </div>
        )}

        {image && (
          <div className="flex justify-center space-x-4">
            <Button
              onClick={handleRemoveBackground}
              disabled={processing || !!processedImage}
              className="bg-[#FF6634] hover:bg-[#e55a2d] text-white"
            >
              {processing ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Processing...
                </>
              ) : (
                "Remove Background"
              )}
            </Button>
            <Button
              onClick={handleDownload}
              disabled={!processedImage}
              variant="outline"
            >
              <Download className="h-4 w-4 mr-2" />
              Download PNG
            </Button>
          </div>
        )}

        {processing && (
          <div className="text-center text-sm text-gray-500">
            Processing may take a few moments. Please wait...
          </div>
        )}
      </CardContent>
    </Card>
  );
}
