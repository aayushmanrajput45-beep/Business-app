"use client"

import dynamic from "next/dynamic"
import { Suspense } from "react"

// Lazy load 3D scene - only loaded when component mounts
const Scene3D = dynamic(
  () => import("@/components/3d/scene").then(mod => mod.Scene3D),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-full flex items-center justify-center">
        <div className="w-16 h-16 rounded-full bg-primary/10 animate-pulse" />
      </div>
    ),
  }
)

interface Scene3DWrapperProps {
  className?: string
  fallback?: React.ReactNode
}

export function Scene3DWrapper({ className, fallback }: Scene3DWrapperProps) {
  const is3DEnabled = typeof window !== "undefined" &&
    process.env.NEXT_PUBLIC_ENABLE_3D === "true" &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches

  if (!is3DEnabled) {
    return fallback ? <>{fallback}</> : (
      <div className={className}>
        <div className="w-full h-full flex items-center justify-center">
          <div className="w-20 h-20 rounded-2xl bg-primary/5 border border-primary/10 flex items-center justify-center">
            <svg className="w-10 h-10 text-primary/20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M12 2L2 7l10 5 10-5-10-5z" />
              <path d="M2 17l10 5 10-5" />
              <path d="M2 12l10 5 10-5" />
            </svg>
          </div>
        </div>
      </div>
    )
  }

  return (
    <Suspense fallback={fallback || <div className={className} />}>
      <Scene3D className={className} />
    </Suspense>
  )
}
