export interface FacebookEmbedInfo {
  href: string;
  width: number;
  height: number;
  portrait: boolean;
}

function extractSrc(input: string): string {
  const match = input.match(/src=["']([^"']+)["']/i);
  return match?.[1] ?? input;
}

export function parseFacebookEmbed(input: string): FacebookEmbedInfo {
  const raw = extractSrc(input);
  const url = new URL(raw, 'https://www.facebook.com');
  const href = url.searchParams.get('href') || raw;
  const width = Number(url.searchParams.get('width') || 267);
  const height = Number(url.searchParams.get('height') || 476);

  return {
    href,
    width,
    height,
    portrait: height >= width,
  };
}

export function buildFacebookEmbedSrc(input: string, autoplay = false): string {
  const { href, portrait } = parseFacebookEmbed(input);
  const width = portrait ? 360 : 640;
  const height = portrait ? 640 : 360;
  const params = new URLSearchParams({
    href,
    show_text: 'false',
    width: String(width),
    height: String(height),
    autoplay: autoplay ? 'true' : 'false',
    t: '0',
  });

  return `https://www.facebook.com/plugins/video.php?${params.toString()}`;
}
