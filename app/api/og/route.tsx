
import { ImageResponse } from 'next/og';

export const runtime = 'edge';

export async function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          background: 'linear-gradient(135deg, #2A2D36 0%, #1A1D23 100%)',
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'white',
          fontFamily: 'Inter',
        }}
      >
        <div style={{ fontSize: 120, marginBottom: 20 }}>🦊</div>
        <h1 style={{ fontSize: 72, fontWeight: 'bold', margin: 0, color: '#5CE1A0' }}>
          FinFox
        </h1>
        <p style={{ fontSize: 32, margin: 0, marginTop: 20, textAlign: 'center', color: '#D1D5DB' }}>
          Your AI CFO that finds hidden fees<br />and negotiates bills
        </p>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    },
  );
}
