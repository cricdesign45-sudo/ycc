'use client'

import { useEffect, useRef, useState } from 'react'

interface CounterProps {
  end: number
  duration?: number
  suffix?: string
  label: string
  delay?: number
}

export default function StatsCounter({ end, duration = 2000, suffix = '', label, delay = 0 }: CounterProps) {
  const [count, setCount] = useState(0)
  const [started, setStarted] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          setStarted(true)
        }
      },
      { threshold: 0.3 }
    )

    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [started])

  useEffect(() => {
    if (!started) return
    const timer = setTimeout(() => {
      const step = end / (duration / 16)
      let current = 0
      const interval = setInterval(() => {
        current += step
        if (current >= end) {
          setCount(end)
          clearInterval(interval)
        } else {
          setCount(Math.floor(current))
        }
      }, 16)
      return () => clearInterval(interval)
    }, delay)
    return () => clearTimeout(timer)
  }, [started, end, duration, delay])

  return (
    <div ref={ref} className="text-center">
      <div
        className="text-4xl sm:text-5xl font-bold text-[var(--text-primary)] mb-1"
        style={{ fontFamily: 'var(--font-oswald)' }}
      >
        {count.toLocaleString('en-IN')}{suffix}
      </div>
      <div className="text-sm font-body text-[var(--text-muted)] uppercase tracking-widest font-medium">
        {label}
      </div>
    </div>
  )
}
