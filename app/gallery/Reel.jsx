'use client'
import { useState, useEffect } from 'react'

const films = [
  'https://d8j0ntlcm91z4.cloudfront.net/user_3MDuAvQYQw7StolJQGlTIclz3My/hf_20261217_100927_7a4b07a5-fe08-4644-ae59-0787c6dc225a.mp4',
  '/bp18.mp4',
  'https://d8j0ntlcm91z4.cloudfront.net/user_3MDuAvQYQw7StolJQGlTIclz3My/hf_20261217_100938_6b095291-4e80-474f-b935-96dc69b44151.mp4'
]

export default function Reel() {
  const [step, setStep] = useState(-1)
  useEffect(() => {
    if (step !== 0 && step !== 2) return
    const timer = setTimeout(() => setStep(step === 0 ? 1 : -1), 4300)
    return () => clearTimeout(timer)
  }, [step])
  const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const next = () => setStep(step === 0 ? 1 : step === 1 && !reduced() ? 2 : -1)
  return (
    <div className="relative mx-auto mb-12 max-w-4xl overflow-hidden rounded-2xl bg-black" style={{aspectRatio:'8/5'}}>
      <video key={step} className="w-full h-full" style={{objectFit:step === 1 ? 'contain' : 'cover'}}
        aria-label="BluePeek client website showcase" muted playsInline controls={step === 1}
        preload="metadata" autoPlay={step >= 0} src={films[step] || '/bp18.mp4#t=0.1'}
        onTimeUpdate={step === 0 || step === 2 ? e => { if (e.currentTarget.currentTime >= 1.8) next() } : undefined}
        onEnded={next} onError={step === 0 || step === 2 ? next : undefined} />
      {step < 0 && <button type="button" className="absolute inset-0 flex items-center justify-center bg-black/30" onClick={() => setStep(reduced() ? 1 : 0)}>
        <span className="rounded-full bg-white px-6 py-3 font-semibold text-slate-950">▶ Play showcase</span>
      </button>}
    </div>
  )
}
