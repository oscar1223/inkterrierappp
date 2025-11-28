'use client'

import Image from 'next/image'
import Link from 'next/link'

type LogoProps = {
  variant?: 'full' | 'icon'
  size?: 'sm' | 'md' | 'lg' | 'xl'
  className?: string
  href?: string
  showText?: boolean
}

const sizeMap = {
  sm: { width: 120, height: 40 },
  md: { width: 180, height: 60 },
  lg: { width: 240, height: 80 },
  xl: { width: 300, height: 100 },
}

const iconSizeMap = {
  sm: { width: 40, height: 40 },
  md: { width: 60, height: 60 },
  lg: { width: 80, height: 80 },
  xl: { width: 100, height: 100 },
}

export default function Logo({
  variant = 'full',
  size = 'md',
  className = '',
  href,
  showText = true,
}: LogoProps) {
  const dimensions = variant === 'full' ? sizeMap[size] : iconSizeMap[size]
  
  const logoContent = (
    <div className={`flex items-center gap-3 ${className}`}>
      <Image
        src={variant === 'full' ? '/logo.svg' : '/icon.svg'}
        alt="InkTerrier Logo"
        width={dimensions.width}
        height={dimensions.height}
        priority
        className="object-contain"
      />
      {variant === 'icon' && showText && (
        <span className="text-xl font-bold text-gray-900">InkTerrier</span>
      )}
    </div>
  )

  if (href) {
    return (
      <Link href={href} className="inline-block">
        {logoContent}
      </Link>
    )
  }

  return logoContent
}

