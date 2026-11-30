import { ImageResponse } from 'next/og';

export const alt = 'Mahesh Raj Bhatt, Assistant Professor of Civil Engineering';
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
          backgroundColor: '#FAF9F6',
          color: '#202020',
          padding: '72px 88px',
          fontFamily: 'Georgia, serif'
        }}
      >
        <div style={{ color: '#817B72', fontSize: 20, letterSpacing: 5 }}>
          KATHMANDU UNIVERSITY · NEPAL
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ color: '#E99055', fontSize: 112, lineHeight: 1.05 }}>Mahesh</div>
          <div style={{ fontSize: 112, lineHeight: 1.05 }}>Raj Bhatt.</div>
          <div style={{ color: '#66645F', fontFamily: 'Arial', fontSize: 28, marginTop: 24 }}>
            Assistant Professor of Civil Engineering
          </div>
        </div>
        <div
          style={{
            alignSelf: 'flex-end',
            color: '#817B72',
            fontFamily: 'Arial',
            fontSize: 20,
            letterSpacing: 3
          }}
        >
          STRUCTURAL & EARTHQUAKE ENGINEERING
        </div>
      </div>
    ),
    size
  );
}
