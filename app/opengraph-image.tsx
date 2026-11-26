import { ImageResponse } from 'next/og';
import { WARD_NAME } from '@/lib/meeting-display';
import { SITE_NAME } from '@/lib/site-metadata';

// Generated at build time and used as og:image for every route.
export const alt = `${SITE_NAME} for the ${WARD_NAME}`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px',
          background: 'linear-gradient(160deg, #1f4e5f 0%, #3c7383 60%, #f4dfb6 100%)',
          color: '#ffffff',
        }}
      >
        <div style={{ display: 'flex', fontSize: 36, opacity: 0.9 }}>{WARD_NAME}</div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', fontSize: 84, fontWeight: 700, lineHeight: 1.05 }}>
            {SITE_NAME}
          </div>
          <div style={{ display: 'flex', marginTop: 24, fontSize: 36, opacity: 0.95 }}>
            Plan, review, and print each Sunday&apos;s program.
          </div>
        </div>
        <div style={{ display: 'flex', fontSize: 28, color: '#1f2933' }}>
          Announcements · Hymns · Prayers · Speakers · Ward business
        </div>
      </div>
    ),
    size,
  );
}
