import { type SVGProps } from 'react'
import { cn } from '@/lib/utils'

interface IconThemeColoredProps extends SVGProps<SVGSVGElement> {
  color: string
  themeName: string
}

export function IconThemeColored({
  color,
  themeName,
  className,
  ...props
}: IconThemeColoredProps) {
  return (
    <svg
      data-name={`icon-theme-${themeName}`}
      xmlns='http://www.w3.org/2000/svg'
      viewBox='0 0 79.86 51.14'
      className={cn(
        'overflow-hidden rounded-[6px]',
        'stroke-primary fill-primary group-data-[state=unchecked]:stroke-muted-foreground group-data-[state=unchecked]:fill-muted-foreground',
        className
      )}
      {...props}
    >
      {/* Background */}
      <rect
        x={0.53}
        y={0.5}
        width={78.83}
        height={50.14}
        rx={3.5}
        ry={3.5}
        fill='#f8f9fa'
        stroke='#e9ecef'
      />
      
      {/* Main content area with theme color */}
      <path
        d='M22.88 0h52.97c2.21 0 4 1.79 4 4v43.14c0 2.21-1.79 4-4 4H22.88V0z'
        fill={color}
        opacity={0.1}
      />
      
      {/* Sidebar */}
      <rect
        x={1}
        y={1}
        width={21}
        height={49}
        rx={3}
        ry={3}
        fill='#ffffff'
        stroke='#e9ecef'
        strokeWidth={0.5}
      />
      
      {/* Header bar with theme color */}
      <rect
        x={25}
        y={8}
        width={50}
        height={4}
        rx={2}
        ry={2}
        fill={color}
        opacity={0.8}
      />
      
      {/* Content bars */}
      <rect
        x={25}
        y={18}
        width={35}
        height={2}
        rx={1}
        ry={1}
        fill={color}
        opacity={0.4}
      />
      <rect
        x={25}
        y={24}
        width={28}
        height={2}
        rx={1}
        ry={1}
        fill={color}
        opacity={0.3}
      />
      <rect
        x={25}
        y={30}
        width={40}
        height={2}
        rx={1}
        ry={1}
        fill={color}
        opacity={0.3}
      />
      
      {/* Sidebar items */}
      <circle cx={6} cy={8} r={2} fill={color} opacity={0.6} />
      <rect x={10} y={7} width={8} height={1.5} rx={0.75} fill='#6c757d' opacity={0.5} />
      
      <circle cx={6} cy={15} r={2} fill='#6c757d' opacity={0.3} />
      <rect x={10} y={14} width={6} height={1.5} rx={0.75} fill='#6c757d' opacity={0.3} />
      
      <circle cx={6} cy={22} r={2} fill='#6c757d' opacity={0.3} />
      <rect x={10} y={21} width={7} height={1.5} rx={0.75} fill='#6c757d' opacity={0.3} />
      
      {/* Accent element with theme color */}
      <rect
        x={60}
        y={35}
        width={12}
        height={8}
        rx={2}
        ry={2}
        fill={color}
        opacity={0.6}
      />
    </svg>
  )
}
