import { ImageResponse } from 'next/og';
import LogoMark from '@/components/layout/LogoMark';

// Rendered once at build time; the static export has no server to render it per request.
export const dynamic = 'force-static';

export const size = {
  width: 180,
  height: 180,
};
export const contentType = 'image/png';

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          background: 'white', // Apple Icons benötigen meist einen soliden Hintergrund
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#4361ee', // Akzentfarbe (--color-text-accent)
        }}
      >
        <LogoMark size={130} />
      </div>
    ),
    {
      ...size,
    }
  );
}
