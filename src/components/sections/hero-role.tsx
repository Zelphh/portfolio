'use client'

import { useRef, useState } from 'react'
import { useAnimationLoop } from '@/hooks/use-animation-loop'

const FPS = 24
/** How long the whole title takes to decode, in ms. */
const DECODE_MS = 800
/** Letters ahead of the settled ones that still show as noise. */
const NOISE_SPAN = 4
const GLYPHS = '<>/\\{}[]=+*#:'

interface HeroRoleProps {
  role: string
}

/**
 * The job title as a prompt line, echoing the `>_` logo. It decodes once
 * from left to right on load; after that only the cursor blinks. The server
 * renders the full title, which is also what reduced motion keeps.
 */
export function HeroRole({ role }: HeroRoleProps) {
  const lineRef = useRef<HTMLParagraphElement>(null)
  const startRef = useRef(0)
  const [text, setText] = useState(role)
  const [done, setDone] = useState(false)

  useAnimationLoop(
    () => {
      const now = performance.now()
      startRef.current ||= now
      const progress = (now - startRef.current) / DECODE_MS
      if (progress >= 1) {
        setText(role)
        setDone(true)
        return
      }
      const settled = Math.floor(progress * role.length)
      const noise = [...role.slice(settled, settled + NOISE_SPAN)]
        .map((c) =>
          c === ' ' ? c : GLYPHS[Math.floor(Math.random() * GLYPHS.length)],
        )
        .join('')
      setText(role.slice(0, settled) + noise)
    },
    { fps: FPS, target: lineRef, enabled: !done },
  )

  return (
    <p
      ref={lineRef}
      className="mt-4 whitespace-nowrap text-[min(4.4vw,1.75rem)] font-semibold text-accent lg:text-[min(2.1vw,2.5rem)]"
    >
      <span className="sr-only">{role}</span>
      <span aria-hidden>
        <span className="text-moss-light">&gt; </span>
        {text}
        <span className="animate-blink">_</span>
      </span>
    </p>
  )
}
