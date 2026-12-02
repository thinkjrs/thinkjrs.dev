import fs from 'node:fs/promises'
import path from 'node:path'
import { ImageResponse } from 'next/og'
import siteMetadata from '@/data/siteMetadata'

// Default social card for pages without their own image, rendered once at build time
export const dynamic = 'force-static'

const font = (pkg: string, file: string) =>
  fs.readFile(path.join(process.cwd(), 'node_modules/@fontsource', pkg, 'files', file))

export async function GET() {
  const [sans, sansBold, mono] = await Promise.all([
    font('ibm-plex-sans', 'ibm-plex-sans-latin-400-normal.woff'),
    font('ibm-plex-sans', 'ibm-plex-sans-latin-600-normal.woff'),
    font('ibm-plex-mono', 'ibm-plex-mono-latin-500-normal.woff'),
  ])

  const grid = 'rgba(28,27,24,0.07)'

  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '72px 80px',
        backgroundColor: '#f6f4ee',
        backgroundImage: `linear-gradient(${grid} 1px, transparent 1px), linear-gradient(90deg, ${grid} 1px, transparent 1px)`,
        backgroundSize: '32px 32px',
        color: '#1c1b18',
        fontFamily: 'Plex Sans',
        borderLeft: '6px solid rgba(185,61,10,0.55)',
      }}
    >
      <div style={{ display: 'flex', fontFamily: 'Plex Mono', fontSize: 28, color: '#6f6a63' }}>
        <span>~/</span>
        <span style={{ color: '#1c1b18' }}>{siteMetadata.headerTitle}</span>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <div style={{ fontSize: 84, fontWeight: 600, letterSpacing: -2, lineHeight: 1.05 }}>
          {siteMetadata.author}
        </div>
        <div style={{ marginTop: 24, fontSize: 36, color: '#57534e' }}>
          {siteMetadata.description}
        </div>
      </div>
      <div
        style={{
          display: 'flex',
          fontFamily: 'Plex Mono',
          fontSize: 24,
          color: '#b93d0a',
          letterSpacing: 2,
        }}
      >
        § NOTEBOOK
      </div>
    </div>,
    {
      width: 1200,
      height: 630,
      fonts: [
        { name: 'Plex Sans', data: sans, weight: 400 },
        { name: 'Plex Sans', data: sansBold, weight: 600 },
        { name: 'Plex Mono', data: mono, weight: 500 },
      ],
    }
  )
}
