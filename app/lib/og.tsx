/* ==========================================================================
   Shared share-image (OpenGraph / Twitter) template — editorial look.
   1200×630: paper text panel on the left, cover photo on the right.
   Fonts are read from @fontsource (WOFF — Satori can't read WOFF2), photos
   from app/og-assets (560×630 JPEG crops of the site imagery). All routes
   using this are statically generated at build time.
   ========================================================================== */
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';
import { brandMarkDataUri, BRAND } from './brand-mark';

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = 'image/png';

const root = process.cwd();

async function font(pkg: string, file: string) {
  return readFile(join(root, 'node_modules', '@fontsource', pkg, 'files', file));
}

async function photo(name: string) {
  const buf = await readFile(join(root, 'app', 'og-assets', `${name}.jpg`));
  return `data:image/jpeg;base64,${buf.toString('base64')}`;
}

type OgOptions = {
  /** small caps line above the title, e.g. "VIDEO · REVIEWED" */
  kicker: string;
  /** main title; `accent` is appended in amber italic */
  title: string;
  accent?: string;
  titleSize?: number;
  /** one line under the title */
  subtitle?: string;
  /** right-aligned footer note, e.g. "Rated 4.6 / 5" */
  note?: string;
  /** file name in app/og-assets (without .jpg) */
  image: string;
};

export async function renderOg({ kicker, title, accent, titleSize = 64, subtitle, note, image }: OgOptions) {
  const [frauncesMed, frauncesItalic, manropeSemi, manropeBold, img] = await Promise.all([
    font('fraunces', 'fraunces-latin-600-normal.woff'),
    font('fraunces', 'fraunces-latin-500-italic.woff'),
    font('manrope', 'manrope-latin-600-normal.woff'),
    font('manrope', 'manrope-latin-700-normal.woff'),
    photo(image)
  ]);

  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', backgroundColor: BRAND.paper }}>
        {/* text panel */}
        <div
          style={{
            width: 640,
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            padding: '56px 56px 48px 64px',
            borderTop: `10px solid ${BRAND.ink}`
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={brandMarkDataUri(44, 'ink')} width={44} height={44} alt="" />
            <div style={{ display: 'flex', fontFamily: 'Manrope', fontWeight: 700, fontSize: 28, letterSpacing: '-0.01em' }}>
              <span style={{ color: BRAND.ink }}>Aurion</span>
              <span style={{ color: BRAND.amberInk }}>&nbsp;Future</span>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', flexGrow: 1, justifyContent: 'center' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 14,
                fontFamily: 'Manrope',
                fontWeight: 700,
                fontSize: 17,
                letterSpacing: '0.2em',
                color: BRAND.amberInk
              }}
            >
              <div style={{ width: 34, height: 2, backgroundColor: BRAND.amberInk }} />
              {kicker.toUpperCase()}
            </div>
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                marginTop: 22,
                fontFamily: 'Fraunces',
                fontWeight: 600,
                fontSize: titleSize,
                lineHeight: 1.04,
                letterSpacing: '-0.03em',
                color: BRAND.ink
              }}
            >
              {/* one flex item per word so title + amber accent wrap together */}
              {[
                ...title.split(' ').map((w) => ({ w, accent: false })),
                ...(accent ? accent.split(' ').map((w) => ({ w, accent: true })) : [])
              ].map(({ w, accent: isAccent }, i) => (
                <span
                  key={i}
                  style={{
                    marginRight: '0.24em',
                    ...(isAccent
                      ? { fontFamily: 'Fraunces Italic', fontWeight: 500, color: BRAND.amberInk }
                      : {})
                  }}
                >
                  {w}
                </span>
              ))}
            </div>
            {subtitle && (
              <div
                style={{
                  display: 'flex',
                  marginTop: 22,
                  fontFamily: 'Manrope',
                  fontWeight: 600,
                  fontSize: 24,
                  lineHeight: 1.45,
                  color: BRAND.ink2
                }}
              >
                {subtitle}
              </div>
            )}
          </div>

          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              borderTop: `2px solid ${BRAND.ink}`,
              paddingTop: 18,
              fontFamily: 'Manrope',
              fontWeight: 700,
              fontSize: 18,
              letterSpacing: '0.16em',
              color: BRAND.ink2
            }}
          >
            <span>AURIONFUTURE.COM</span>
            {note && <span style={{ letterSpacing: '0.02em', color: BRAND.ink }}>{note}</span>}
          </div>
        </div>

        {/* photo */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={img} width={560} height={630} alt="" style={{ objectFit: 'cover' }} />
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: 'Fraunces', data: frauncesMed, weight: 600, style: 'normal' },
        { name: 'Fraunces Italic', data: frauncesItalic, weight: 500, style: 'italic' },
        { name: 'Manrope', data: manropeSemi, weight: 600, style: 'normal' },
        { name: 'Manrope', data: manropeBold, weight: 700, style: 'normal' }
      ]
    }
  );
}
