"use client";

import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toPng } from "html-to-image";

const fonts = [
  {
    name: "Rastanty Cortez",
    class: "font-rastanty",
    description: "Elegant with distinctive curves and sharp edges",
  },
  {
    name: "Zapfino",
    class: "font-zapfino",
    description: "Flowing calligraphic style with elaborate curves",
  },
  {
    name: "Xingkai SC",
    class: "font-xingkai",
    description: "Traditional Chinese calligraphy-inspired strokes",
  },
  {
    name: "Bickham Script Pro",
    class: "font-bickham",
    description: "18th-century handwriting style",
  },
  {
    name: "Edwardian Script ITC",
    class: "font-edwardian",
    description: "Elegant Edwardian era-inspired script",
  },
  {
    name: "Vladimir Script",
    class: "font-vladimir",
    description: "Flowing casual script with natural handwriting feel",
  },
  {
    name: "Brush Script MT",
    class: "font-brush-script",
    description: "Fluid strokes mimicking paintbrush writing",
  },
  {
    name: "Great Vibes",
    class: "font-great-vibes",
    description: "Smooth, clean lines with elegant flow",
  },
  {
    name: "Pinyon Script",
    class: "font-pinyon-script",
    description: "Romantic letterforms with expressive strokes",
  },
  {
    name: "Herr Von Muellerhoff",
    class: "font-herr-von-muellerhoff",
    description: "Traditional calligraphy-inspired elegance",
  },
  {
    name: "Tangerine",
    class: "font-tangerine",
    description: "Playful and elegant script font",
  },
  {
    name: "Pacifico",
    class: "font-pacifico",
    description: "Fun and casual script with a retro feel",
  },
  {
    name: "Satisfy",
    class: "font-satisfy",
    description: "Balanced script with a personal touch",
  },
  {
    name: "Dancing Script",
    class: "font-dancing-script",
    description: "Lively, casual script with a bounce",
  },
  {
    name: "Lucida Handwriting",
    class: "font-lucida-handwriting",
    description: "Classic handwriting-style script",
  },
  {
    name: "Freestyle Script",
    class: "font-freestyle-script",
    description: "Informal, rapid handwriting style",
  },
];

const colors = [
  { name: "Black", value: "#000000" },
  { name: "Blue", value: "#0000FF" },
  { name: "Orange", value: "#FF6634" },
  { name: "Green", value: "#008000" },
];

const personalityTypes = [
  "Quirky",
  "Creative",
  "Empathetic",
  "Ambitious",
  "Charismatic",
  "Optimistic",
  "Pragmatic",
  "Adventurous",
  "Analytical",
  "Compassionate",
  "Curious",
  "Energetic",
  "Humble",
  "Reliable",
  "Visionary",
  "Resilient",
  "Spontaneous",
  "Passionate",
  "Loyal",
  "Innovative",
];

export function SignatureGenerator() {
  const [name, setName] = useState("");
  const [selectedFont, setSelectedFont] = useState(fonts[0].class);
  const [selectedColor, setSelectedColor] = useState(colors[0].value);
  const [personality, setPersonality] = useState("");
  const signatureRef = useRef<HTMLDivElement>(null);

  const downloadSignature = async () => {
    if (signatureRef.current) {
      const dataUrl = await toPng(signatureRef.current, {
        backgroundColor: "transparent",
      });
      const link = document.createElement("a");
      link.download = `signature-${Date.now()}.png`;
      link.href = dataUrl;
      link.click();
    }
  };

  const generatePersonality = (name: string, font: string) => {
    const normalizedName = name.toLowerCase();
    const nameHash = normalizedName
      .split("")
      .reduce((acc, char) => acc + char.charCodeAt(0), 0);
    const fontHash = font
      .split("")
      .reduce((acc, char) => acc + char.charCodeAt(0), 0);
    const combinedHash = (nameHash * fontHash) % personalityTypes.length;
    return personalityTypes[combinedHash];
  };

  useEffect(() => {
    if (name && selectedFont) {
      const normalizedName = name.toLowerCase();
      const newPersonality = generatePersonality(normalizedName, selectedFont);
      setPersonality(newPersonality);
    } else {
      setPersonality("");
    }
  }, [name, selectedFont]);

  return (
    <div className="max-w-7xl mx-auto p-4 sm:p-6 space-y-8">
      <div className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="name" className="text-lg">
            Your Name
          </Label>
          <Input
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your name"
            className="w-full"
          />
        </div>

        <div className="space-y-2 text-lg">
          <Label>Select Color</Label>
          <Select onValueChange={setSelectedColor} defaultValue={selectedColor}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {colors.map((color) => (
                <SelectItem key={color.value} value={color.value}>
                  {color.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {fonts.map((font) => (
          <div
            key={font.class}
            className={`border rounded-lg p-4 cursor-pointer hover:border-[#FF6634] transition-colors ${
              selectedFont === font.class
                ? "border-[#FF6634]"
                : "border-gray-200"
            }`}
            onClick={() => setSelectedFont(font.class)}
          >
            <div
              className={`h-16 sm:h-20 flex items-center justify-center ${font.class}`}
              style={{ color: selectedColor }}
            >
              <span className="text-2xl sm:text-3xl">{name || "Sign"}</span>
            </div>
            <div className="text-center mt-2 space-y-1">
              <p className="font-medium text-base sm:text-sm">{font.name}</p>
              <p className="text-xs text-gray-500 hidden sm:block">
                {font.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="border rounded-lg p-8 bg-white">
        <div
          ref={signatureRef}
          className={`min-h-[100px] flex items-center justify-center ${selectedFont}`}
          style={{ color: selectedColor }}
        >
          <span className="text-4xl">{name || "Your Signature"}</span>
        </div>
      </div>

      {personality && (
        <div className="text-center p-4 bg-gray-100 rounded-lg">
          <p className="text-lg font-semibold">Your Signature Personality:</p>
          <p className="text-2xl text-[#FF6634]">{personality}</p>
          <p className="text-sm text-gray-600 mt-2">
            Based on your name and chosen font, our AI suggests this personality
            type for you!
          </p>
        </div>
      )}

      <Button
        onClick={downloadSignature}
        className="w-full bg-[#FF6634] hover:bg-[#e55a2d] text-white"
        disabled={!name}
      >
        Download Signature
      </Button>
    </div>
  );
}
