import React, { useState } from "react";

const DesignerEmbed: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);

  const handleMaximize = () => {
    window.open("https://design.certopus.com/en/certificate", "_blank", "noopener,noreferrer");
  };

  const handleIframeLoad = () => {
    setIsLoading(false);
  };

  return (
    <div className="designer-embed-section py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="relative max-w-6xl mx-auto" data-aos="fade-up" data-aos-delay="200">
          {/* Header with maximize button */}
          <div className="bg-white border border-gray-200 rounded-t-lg px-4 py-3 flex items-center justify-between shadow-sm">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-red-500 rounded-full"></div>
              <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <span className="ml-4 text-sm text-gray-600 font-medium">
                design.certopus.com
              </span>
            </div>
            
            <button
              onClick={handleMaximize}
              className="flex items-center space-x-2 px-3 py-1.5 bg-[#ff6e30] text-white rounded-md hover:bg-[#e55a28] transition-colors duration-200 text-sm font-medium"
              title="Open in new window"
            >
              <svg 
                className="w-4 h-4" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth={2} 
                  d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" 
                />
              </svg>
              <span>Open Full Designer</span>
            </button>
          </div>

          {/* Loading indicator */}
          {isLoading && (
            <div className="absolute inset-0 bg-white border border-gray-200 rounded-b-lg flex items-center justify-center z-10">
              <div className="text-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#ff6e30] mx-auto mb-4"></div>
                <p className="text-[#2c353d]">Loading Certificate Designer...</p>
              </div>
            </div>
          )}

          {/* Designer iframe */}
          <div className="relative bg-white border-x border-b border-gray-200 rounded-b-lg overflow-hidden shadow-lg">
            <iframe
              src="https://design.certopus.com/en/certificate"
              className="w-full h-[600px] md:h-[700px] lg:h-[800px]"
              frameBorder="0"
              allowFullScreen
              onLoad={handleIframeLoad}
              title="Certopus Badge Designer"
              sandbox="allow-same-origin allow-scripts allow-forms allow-popups allow-popups-to-escape-sandbox"
            />
          </div>

          {/* Bottom CTA */}
          <div className="text-center mt-6">
            <p className="text-[#2c353d] mb-4">
              Want the full experience? Open the designer in a new window for better performance.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button
                onClick={handleMaximize}
                className="bg-[#ff6e30] hover:bg-[#e55a28] text-white px-6 py-3 rounded-lg font-semibold transition-colors duration-300 flex items-center space-x-2"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
                <span>Open Full Designer</span>
              </button>
              
              <div className="text-sm text-gray-500 flex items-center space-x-4">
                <span className="flex items-center">
                  <svg className="w-4 h-4 text-green-500 mr-1" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  100% Free
                </span>
                <span className="flex items-center">
                  <svg className="w-4 h-4 text-green-500 mr-1" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  No Registration
                </span>
                <span className="flex items-center">
                  <svg className="w-4 h-4 text-green-500 mr-1" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  Instant Download
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DesignerEmbed;
