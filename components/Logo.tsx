interface LogoProps {
  width?: number
  height?: number
  className?: string
}

export default function Logo({ width = 24, height = 24, className = "" }: LogoProps) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width={width} 
      height={height} 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round"
      className={className}
      style={{ color: 'var(--fg)' }}
    >
      <rect x="3" y="4" width="18" height="14" rx="2" ry="2"></rect>
      <path d="M7 8h10"></path>
      <path d="M7 12h8"></path>
      <path d="M7 16h6"></path>
    </svg>
  )
}
