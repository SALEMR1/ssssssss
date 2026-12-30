'use client';

import { buildFacebookEmbedSrc, parseFacebookEmbed } from '@/lib/facebook-embed';

interface FacebookVideoPlayerProps {
  src: string;
  title: string;
  autoplay?: boolean;
  className?: string;
}

export default function FacebookVideoPlayer({
  src,
  title,
  autoplay = false,
  className = '',
}: FacebookVideoPlayerProps) {
  const { portrait } = parseFacebookEmbed(src);
  const embedSrc = buildFacebookEmbedSrc(src, autoplay);

  return (
    <div
      className={`relative overflow-hidden rounded-2xl bg-black ${
        portrait
          ? 'mx-auto aspect-[9/16] h-[min(68dvh,640px)] w-auto max-w-full'
          : 'mx-auto aspect-video w-full max-w-3xl max-h-[68dvh]'
      } ${className}`}
    >
      <iframe
        src={embedSrc}
        title={title}
        className="absolute inset-0 h-full w-full"
        style={{ border: 'none', overflow: 'hidden' }}
        scrolling="no"
        allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share; fullscreen"
        allowFullScreen
      />
    </div>
  );
}
