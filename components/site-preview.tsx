'use client'

import { useState } from 'react'
import { ExternalLink, LoaderCircle } from 'lucide-react'

export function SitePreview({ url, name }: { url: string; name: string }) {
  const [loading, setLoading] = useState(true)
  const [failed, setFailed] = useState(false)
  return <div className="preview-wrap"><div className="preview-bar"><span className="preview-dots"><i /><i /><i /></span><span className="truncate font-mono text-xs text-muted-foreground">{url.replace('https://', '')}</span><a href={url} target="_blank" rel="noreferrer" aria-label={`Open ${name} in a new tab`}><ExternalLink className="size-4 text-muted-foreground hover:text-accent" /></a></div><div className="preview-frame">{loading && !failed && <div className="preview-loading"><LoaderCircle className="size-5 animate-spin text-accent" /><span>Loading live preview</span></div>}{failed && <div className="preview-loading"><p>This site prevents embedded previews.</p><a className="button button-primary" href={url} target="_blank" rel="noreferrer">Open live site <ExternalLink className="size-4" /></a></div>} {!failed && <iframe title={`${name} live preview`} src={url} onLoad={() => setLoading(false)} onError={() => { setLoading(false); setFailed(true) }} />}</div></div>
}
