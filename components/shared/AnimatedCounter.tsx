"use client"

import { useEffect, useRef, useState } from "react"
import { useInView } from "framer-motion"
import anime from "animejs"

interface AnimatedCounterProps {
  value: number
  duration?: number
  className?: string
}

export function AnimatedCounter({ value, duration = 2000, className }: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true, margin: "0px" })
  const [displayValue, setDisplayValue] = useState(0)

  useEffect(() => {
    if (isInView && ref.current) {
      const animation = anime({
        targets: { value: 0 },
        value: value,
        duration: duration,
        easing: "easeOutExpo",
        update: function(anim) {
          setDisplayValue(Math.round(anim.animatables[0].target.value))
        },
      })
      
      return () => {
        animation.pause()
      }
    }
  }, [isInView, value, duration])

  return <span ref={ref} className={className}>{displayValue}</span>
}
