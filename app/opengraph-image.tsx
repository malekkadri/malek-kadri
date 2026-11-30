import { ImageResponse } from 'next/og'

export const alt = 'Malek Kadri — Software Engineer — Backend & Open Source'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function Image() { return new ImageResponse(<div style={{ width: '100%', height: '100%', display: 'flex', background: '#0c1011', color: '#edf2f0', padding: '72px', fontFamily: 'Arial, sans-serif', position: 'relative' }}><div style={{ position: 'absolute', inset: 24, border: '1px solid #293233', display: 'flex' }} /><div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', width: '100%' }}><div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 20, letterSpacing: 4, textTransform: 'uppercase', color: '#a8e6cf' }}><span>MK/26</span><span>Tunis / TN</span></div><div style={{ display: 'flex', flexDirection: 'column' }}><span style={{ fontSize: 92, lineHeight: 1, letterSpacing: -6 }}>Malek Kadri</span><span style={{ fontSize: 46, color: '#96a09d', marginTop: 18 }}>Software Engineer / Backend &amp; Open Source</span></div><div style={{ display: 'flex', justifyContent: 'space-between', color: '#96a09d', fontSize: 18, letterSpacing: 2, textTransform: 'uppercase' }}><span>PHP / Symfony / Laravel / Open source</span><span style={{ color: '#a8e6cf' }}>Available for projects</span></div></div></div>, size) }
