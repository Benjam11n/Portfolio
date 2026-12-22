import Image from "next/image";
import { useCallback, useState } from "react";
import type { RefObject } from "react";

import { Magnetic } from "@/components/shared/effects/magnetic";

interface AboutImageCardProps {
  alt: string;
  className: string;
  fallback: string;
  imageRef?: RefObject<HTMLDivElement | null>;
  src: string;
}

export const AboutImageCard = ({
  alt,
  className,
  fallback,
  imageRef,
  src,
}: AboutImageCardProps) => {
  const [failedSrc, setFailedSrc] = useState<string>();
  const onError = useCallback(() => setFailedSrc(src), [src]);
  return (
    <Magnetic strength={imageRef ? 0.3 : 0.4}>
      <div className={className} ref={imageRef}>
        {src && failedSrc !== src ? (
          <Image
            alt={alt}
            className={
              alt === "Hero Image"
                ? "object-cover opacity-80"
                : "object-cover transition-transform duration-500 hover:scale-110"
            }
            fetchPriority="high"
            fill
            onError={onError}
            priority
            sizes="(max-width: 640px) 100px, 150px"
            src={src}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-muted-foreground text-xs">
            {fallback}
          </div>
        )}
      </div>
    </Magnetic>
  );
};
