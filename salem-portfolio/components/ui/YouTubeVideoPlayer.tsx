'use client';

import { youtubeEmbedSrc } from '@/lib/youtube-embed';

interface YouTubeVideoPlayerProps {
  videoId: string;
  title: string;
  autoplay?: boolean;
  portrait?: boolean;
  className?: string;
}

export default function YouTubeVideoPlayer({
  videoId,
  title,
  autoplay = false,
  portrait = true,
  className = '',
}: YouTubeVideoPlayerProps) {
  return (
    <div
      className={`relative overflow-hidden rounded-2xl bg-black ${
        portrait
          ? 'mx-auto aspect-[9/16] h-[min(68dvh,640px)] w-auto max-w-full'
          : 'mx-auto aspect-video w-full max-w-3xl max-h-[68dvh]'
      } ${className}`}
    >
      <iframe
        src={youtubeEmbedSrc(videoId, autoplay)}
        title={title}
        className="absolute inset-0 h-full w-full"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
      />
    </div>
  );
}
