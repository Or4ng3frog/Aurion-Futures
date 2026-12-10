import { ImageResponse } from 'next/og';
import { brandMarkDataUri, BRAND } from './lib/brand-mark';

// Apple touch icon — paper mark on ink (matches the favicon).
export const size = { width: 180, height: 180 };
export const contentType = 'image/png';

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: BRAND.ink }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={brandMarkDataUri(128, 'paper')} width={128} height={128} alt="" />
      </div>
    ),
    { ...size }
  );
}
