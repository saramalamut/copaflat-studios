'use client';

import Image from 'next/image';
import { useState } from 'react';

interface OvadiaImageProps {
  src: string;
  alt: string;
}

export default function OvadiaImage({ src, alt }: OvadiaImageProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <div className="relative aspect-[3/4] bg-neutral-200 rounded-xl overflow-hidden">
      <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-accent/20 to-accent-dark/40">
        <span className="text-8xl font-serif font-bold text-accent/30">O</span>
      </div>
      {!imageError && (
        <Image
          src={src}
          alt={alt}
          fill
          className="object-cover"
          onError={() => setImageError(true)}
        />
      )}
    </div>
  );
}
