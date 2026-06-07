import React, { useState, useEffect } from 'react';
import type { UseCase } from '@/lib/use-case-data';

interface BlockItem {
  title: string;
  description: string;
  image: string;
}

interface Block {
  icon: string;
  title: string;
  items: BlockItem[];
}

export default function UseCaseConsolidated({ useCase }: { useCase: UseCase }) {
  const defaultImages = [
    "/images/use-cases/certopus-credential-issuance.png",
    "/images/use-cases/Bulk issuance.png",
    "/images/use-cases/certopus-verification.png",
    "/images/use-cases/certopus-badge-sharing.png",
    "/images/use-cases/certopus-compliance-dashboard.png",
  ];

  const deelImages = useCase.images && useCase.images.length > 0 ? useCase.images : defaultImages;

  const blocks: Block[] = [];
  let imageIndex = 0;

  const getImage = () => {
    const img = deelImages[imageIndex % deelImages.length];
    imageIndex++;
    return img;
  };

  // 1. Process / How it works
  if (useCase.process && useCase.process.length > 0) {
    blocks.push({
      icon: "https://website-media.deel.com/Vector_019b42613e.png",
      title: "Streamlined Credentialing Workflows",
      items: useCase.process.map(p => ({
        title: p.title,
        description: p.description,
        image: p.image || getImage()
      }))
    });
  }

  // 2. What to look for
  if (useCase.whatToLookFor) {
    blocks.push({
      icon: "https://website-media.deel.com/devices_dc3238929e.png",
      title: useCase.whatToLookFor.title,
      items: useCase.whatToLookFor.points.map(pt => {
        const parts = pt.split(':');
        return {
          title: parts.length > 1 ? parts[0].trim() : "Platform Capability",
          description: parts.length > 1 ? parts.slice(1).join(':').trim() : pt,
          image: getImage()
        }
      }).slice(0, 3)
    });
  }

  // 3. The Digital Advantage (Problems OR Features fallback)
  if (useCase.problems && useCase.problems.length > 0) {
    blocks.push({
      icon: "https://website-media.deel.com/sync_50f884f2c7.png",
      title: "Scale without the administrative overhead",
      items: useCase.problems.slice(0, 3).map(p => ({
        title: p.after.length > 50 ? p.after.substring(0, 50) + "..." : p.after,
        description: `Upgrades from: ${p.before}`,
        image: p.image || getImage()
      }))
    });
  } else if (useCase.features && useCase.features.length > 0) {
    blocks.push({
      icon: "https://website-media.deel.com/sync_50f884f2c7.png",
      title: "Scale without the administrative overhead",
      items: useCase.features.slice(0, 3).map(f => ({
        title: f.title,
        description: f.description,
        image: f.image || getImage()
      }))
    });
  }

  // 4. Benefits
  if (useCase.benefits && useCase.benefits.items.length > 0) {
    blocks.push({
      icon: "https://website-media.deel.com/devices_dc3238929e.png",
      title: useCase.benefits.title,
      items: useCase.benefits.items.map(b => ({
        title: b.title,
        description: b.description,
        image: b.image || getImage()
      }))
    });
  }

  // 5. Differentiators
  if (useCase.differentiators && useCase.differentiators.items.length > 0) {
    blocks.push({
      icon: "https://website-media.deel.com/sync_50f884f2c7.png",
      title: useCase.differentiators.title,
      items: useCase.differentiators.items.map(d => ({
        title: d.title,
        description: d.description,
        image: d.image || getImage()
      }))
    });
  }

  // 6. Who is for
  if (useCase.whoIsFor && useCase.whoIsFor.items.length > 0) {
    blocks.push({
      icon: "https://website-media.deel.com/Vector_019b42613e.png",
      title: useCase.whoIsFor.title,
      items: useCase.whoIsFor.items.map(w => ({
        title: w.title,
        description: w.description,
        image: w.image || getImage()
      }))
    });
  }

  // 7. Roadmap
  if (useCase.roadmap && useCase.roadmap.items.length > 0) {
    blocks.push({
      icon: "https://website-media.deel.com/Vector_019b42613e.png",
      title: useCase.roadmap.title,
      items: useCase.roadmap.items.map(r => ({
        title: r.title,
        description: r.description,
        image: r.image || getImage()
      }))
    });
  }

  const defaultImage = blocks[0]?.items[0]?.image || deelImages[0];
  const [activeImage, setActiveImage] = useState<string>(defaultImage);

  useEffect(() => {
    if (blocks.length > 0 && blocks[0].items.length > 0) {
      setActiveImage(blocks[0].items[0].image);
    }
    // Preload images
    deelImages.forEach(src => {
      const img = new window.Image();
      img.src = src;
    });
  }, [useCase.slug]);

  if (blocks.length === 0) return null;

  return (
    <div className="w-full px-6 lg:px-[64px] py-[80px] bg-[#F9FAFA] relative z-10">
      <div className="max-w-[1312px] w-full mx-auto flex flex-col">
        <div className="flex flex-col">
          <p className="text-[#8E9397] uppercase tracking-widest text-[12px] md:text-[14px] font-semibold mb-4">
            Full Platform Experience
          </p>
          <div className="mb-[64px] lg:mb-[120px]">
            <h2 className="text-[#011E53] font-playfair text-[32px] md:text-[44px] font-bold leading-[1.1] tracking-tight max-w-[850px]">
              Go from drafting to verifying without switching tools
            </h2>
          </div>
        </div>

        {/* Global Split Layout */}
        <div className="flex flex-col lg:flex-row gap-[40px] lg:gap-[120px] w-full items-start relative">

          {/* Left Image sticky container */}
          <div className="w-full lg:w-1/2 lg:sticky lg:top-[120px]">
            <div className="max-w-[638px] mx-auto w-full transition-opacity duration-300 relative">
              {deelImages.map((src, i) => (
                <img
                  key={i}
                  alt="Platform screenshot"
                  loading="lazy"
                  width="638"
                  height="638"
                  className={`w-full h-auto text-transparent transition-all duration-700 ease-in-out ${activeImage === src ? 'opacity-100 relative translate-y-0' : 'opacity-0 absolute top-0 left-0 translate-y-4'}`}
                  src={src}
                />
              ))}
            </div>
          </div>

          {/* Right content container */}
          <div className="w-full lg:w-1/2 flex flex-col gap-[64px] lg:gap-[100px] pb-[120px]">
            {blocks.map((block, i) => (
              <div key={i} className="flex flex-col w-full">
                {/* Block Header (Icon above Header) */}
                <div className="flex flex-col gap-4 mb-6">
                  <div className="w-[32px] h-[32px] flex items-center justify-start">
                    <img
                      src={block.icon}
                      alt=""
                      width="32"
                      height="32"
                      className="max-w-[32px]"
                    />
                  </div>
                  <h3 className="text-[20px] md:text-[24px] font-bold text-[#011E53] leading-tight m-0 p-0 tracking-[-0.01em]">
                    {block.title}
                  </h3>
                </div>

                {/* Block Items (Flat List) */}
                <div className="flex flex-col w-full border-t border-[#E5E5E5]">
                  {block.items.map((item, j) => (
                    <button
                      key={j}
                      type="button"
                      tabIndex={0}
                      onMouseEnter={() => setActiveImage(item.image)}
                      onFocus={() => setActiveImage(item.image)}
                      className={`group flex flex-col text-left relative w-full py-4 md:py-6 border-b border-[#E5E5E5] transition-all duration-300 outline-none cursor-pointer ${activeImage === item.image ? 'opacity-100' : 'opacity-60 hover:opacity-100'}`}
                    >
                      <div className="flex w-full items-center justify-between">
                        <div className="flex-1 pr-4">
                          <p className={`text-[16px] md:text-[18px] font-semibold tracking-tight leading-tight m-0 transition-colors duration-300 text-[#011E53]`}>
                            {item.title}
                          </p>
                        </div>
                        <div className={`transition-all duration-300 flex items-center justify-center ${activeImage === item.image ? 'opacity-100 translate-x-0 text-[#011E53]' : 'opacity-0 translate-x-[-10px] text-[#011E53] group-hover:opacity-100 group-hover:translate-x-0'}`}>
                          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <polyline points="9 18 15 12 9 6"></polyline>
                          </svg>
                        </div>
                      </div>

                      {/* Sub-item description always visible */}
                      <div className="w-full mt-2 lg:mt-3">
                        <p className="text-[14px] md:text-[16px] text-[#4E4E4E] leading-[1.6] max-w-[95%] m-0">
                          {item.description}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </div>
  );
}
