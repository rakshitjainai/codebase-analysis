import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Playfair_Display } from "next/font/google";
const playfairDisplay = Playfair_Display({ subsets: ["latin"],display: "swap", weight: "700" });

interface SignatureTraitProps {
  title: string;
  description: string;
  signature: string | React.ReactElement;
}

function SignatureTrait({
  title,
  description,
  signature,
}: SignatureTraitProps) {
  return (
    <Card className="overflow-hidden">
      <CardContent className="p-6">
        <div className="mb-6 min-h-[100px] flex items-center justify-center">
          <span className="font-signature text-4xl">{signature}</span>
        </div>
        <div className="text-center space-y-2">
          <h3 className="font-semibold text-lg text-gray-900">{title}</h3>
          <p className="text-gray-500">{description}</p>
        </div>
      </CardContent>
    </Card>
  );
}

export default function SignatureTraits() {
  const traits = [
    {
      signature: "𝓑𝓻𝓾𝓬𝓮",
      title: "Unreadable letters",
      description: "Clever, mental agility",
    },
    {
      signature: "𝒟 𝒥𝒶𝓎",
      title: "Easy to read",
      description: "Transparent personality",
    },
    {
      signature: "𝒟𝒶𝓋𝒾𝒹 𝒢𝓇𝒶𝒽𝒶𝓂",
      title: "Clear first name, unreadable last name",
      description: "Approachable",
    },
    {
      signature: (
        <img
          src="https://signaturely.com/wp-content/uploads/2020/04/with-underline-signaturely.svg"
          alt="Upward angle"
          className="inline w-[313px] h-[150px]"
        />
      ),

      title: "With underline",
      description: "Proud and vain",
    },
    {
      signature: (
        <img
          src="https://signaturely.com/wp-content/uploads/2020/04/ends-with-a-flick-signaturely.svg"
          alt="Ends with a flick"
          className="inline w-[313px] h-[150px]"
        />
      ),
      title: "Ends with a flick",
      description: "Energetic, a go-getter",
    },
    {
      signature: (
        <img
          src="https://signaturely.com/wp-content/uploads/2020/04/upward-angle-signaturely.svg"
          alt="Upward angle"
          className="inline w-[313px] h-[150px]"
        />
      ),
      title: "Upward angle",
      description: "Ambitious and optimist",
    },
    {
      signature: (
        <img
          src="https://signaturely.com/wp-content/uploads/2020/04/downward-angle-signaturely.svg"
          alt="Downward angle"
          className="inline w-[313px] h-[150px]"
        />
      ),
      title: "Downward angle",
      description: "Avoids risks, pessimist",
    },
    {
      signature: (
        <img
          src="https://signaturely.com/wp-content/uploads/2020/04/slanted-signaturely.svg"
          alt="Slanted"
          className="inline w-[313px] h-[150px]"
        />
      ),
      title: "Slanted",
      description: "Extrovert and friendly",
    },
    {
      signature: "𝒦𝒾𝓂",
      title: "Just a nickname",
      description: "Self-confident",
    },
    {
      signature: "𝒥.𝒦.",
      title: "Initials only",
      description: "Mysterious aura",
    },
    {
      signature: "𝒥𝒜𝒴",
      title: "Bold capitals",
      description: "Arrogant",
    },
    {
      signature: "𝒟𝒶𝓋𝒾𝓈",
      title: "No last name",
      description: "Relaxed, friendly",
    },
  ];

  return (
    <div className="min-h-screen bg-[#072056] py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* New content added here */}
        <div className="text-center mb-12 max-w-4xl mx-auto">
          <h2
            className={`${playfairDisplay.className} text-3xl font-bold text-white tracking-normal`}
          >
            What Makes Your Signature Unique?
          </h2>
          <p className="mt-4 text-lg text-white tracking-wider">
            Your signature is more than just a scribble-it’s a personal mark
            that reflects your identity. With our specialized signature
            generator, you can instantly create and apply elegant, custom
            signatures to your certificates. And no two signatures are alike,
            making every signed certificate feel unique and personal.
          </p>
        </div>
        <h1
          className={`${playfairDisplay.className} text-3xl font-bold text-center text-white mb-12`}
        >
          Your personality based on signature traits
        </h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {traits.map((trait) => (
            <SignatureTrait
              key={trait.title}
              title={trait.title}
              description={trait.description}
              signature={trait.signature}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
