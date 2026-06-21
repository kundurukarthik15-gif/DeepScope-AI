import React, { useState } from 'react';
import { Image, X, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';

export default function ImageGallery({ images }) {
  const [activeImage, setActiveImage] = useState(null);

  if (!images || images.length === 0) return null;

  return (
    <div className="space-y-6">
      <h3 className="text-xs uppercase font-mono tracking-widest text-slate-500 font-semibold flex items-center gap-2">
        <Image size={14} className="text-accentCyan" /> Extracted Visual Insights
      </h3>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {images.map((image, index) => (
          <div
            key={index}
            onClick={() => setActiveImage(image)}
            className="group relative h-40 rounded-2xl overflow-hidden bg-white/5 border border-white/5 hover:border-accentCyan/30 cursor-pointer shadow-md transition-all"
          >
            {/* Image */}
            <img
              src={image.url}
              alt={image.caption}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-darkBg-950 via-darkBg-950/20 to-transparent opacity-60 group-hover:opacity-85 transition-opacity"></div>
            
            {/* Action Icon */}
            <div className="absolute top-3 right-3 p-1.5 rounded-lg bg-darkBg-950/60 border border-white/10 opacity-0 group-hover:opacity-100 transition-opacity text-slate-200">
              <Maximize2 size={12} />
            </div>

            {/* Info */}
            <div className="absolute bottom-3 left-3 right-3 space-y-0.5">
              <span className="text-[9px] font-mono bg-accentCyan/20 text-accentCyan px-1.5 py-0.5 rounded border border-accentCyan/20">
                {image.source}
              </span>
              <p className="text-[11px] text-slate-200 font-medium line-clamp-1 mt-1">
                {image.caption}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox Modal */}
      {activeImage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-darkBg-950/90 backdrop-blur-md p-4">
          <div className="relative max-w-4xl w-full glass-panel border border-white/10 rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row">
            {/* Close button */}
            <button
              onClick={() => setActiveImage(null)}
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-darkBg-950/80 border border-white/10 text-slate-400 hover:text-white transition-all"
            >
              <X size={18} />
            </button>

            {/* Image display */}
            <div className="md:w-2/3 h-80 md:h-[450px] bg-black/40 flex items-center justify-center">
              <img
                src={activeImage.url}
                alt={activeImage.caption}
                className="w-full h-full object-contain"
              />
            </div>

            {/* Image Details sidebar */}
            <div className="md:w-1/3 p-6 flex flex-col justify-between bg-darkBg-900 border-t md:border-t-0 md:border-l border-white/5">
              <div className="space-y-4">
                <div className="space-y-1">
                  <span className="text-[10px] font-mono bg-accentCyan/15 text-accentCyan px-2 py-0.5 rounded-full border border-accentCyan/25">
                    Source: {activeImage.source}
                  </span>
                  <h4 className="text-base font-bold text-slate-100 mt-2">Visual Highlight</h4>
                </div>
                <p className="text-sm text-slate-400 leading-relaxed">
                  {activeImage.caption || "Scraped image element mapping visual branding context."}
                </p>
              </div>

              <div className="text-[10px] text-slate-600 font-mono pt-4 border-t border-white/5">
                Extracted via Context.dev Image Intelligence API
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
