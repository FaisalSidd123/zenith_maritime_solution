import { motion } from 'framer-motion'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { EASE } from '../../lib/motion'

/**
 * Animatable geometric Compass Rose SVG (bearing ring, degree ticks, rotating needle).
 * Purely decorative when `aria-hidden` is true.
 */
export function Compass({
  size = 180,
  needleAngle = 0,
  strokeColor = 'var(--gold)',
  secondaryColor = 'var(--teal)',
  animateRing = false,
  watermark = false,
  className = '',
}) {
  const reducedMotion = useReducedMotion()
  const ticks = Array.from({ length: 36 }, (_, i) => i * 10)
  const cardinals = [
    { label: 'N', x: 100, y: 18 },
    { label: 'E', x: 183, y: 104 },
    { label: 'S', x: 100, y: 190 },
    { label: 'W', x: 17, y: 104 },
  ]

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      fill="none"
      aria-hidden="true"
      className={className}
      style={watermark ? { opacity: 0.04 } : undefined}
    >
      {/* Outer bearing ring */}
      <motion.circle
        cx="100"
        cy="100"
        r="86"
        stroke={strokeColor}
        strokeWidth="1.2"
        initial={animateRing && !reducedMotion ? { pathLength: 0, opacity: 0.3 } : false}
        animate={{ pathLength: 1, opacity: 0.85 }}
        transition={{ duration: 0.8, ease: EASE.tide }}
      />
      {/* Inner teal ring */}
      <circle
        cx="100"
        cy="100"
        r="68"
        stroke={secondaryColor}
        strokeWidth="0.9"
        strokeDasharray="3 5"
        opacity="0.7"
      />
      {/* Crosshairs */}
      <line x1="100" y1="24" x2="100" y2="176" stroke={strokeColor} strokeWidth="0.6" opacity="0.35" />
      <line x1="24" y1="100" x2="176" y2="100" stroke={strokeColor} strokeWidth="0.6" opacity="0.35" />

      {/* Degree ticks */}
      {ticks.map((deg) => {
        const isMajor = deg % 90 === 0
        const isMid = deg % 30 === 0
        const rad = ((deg - 90) * Math.PI) / 180
        const r1 = isMajor ? 74 : isMid ? 78 : 82
        const r2 = 86
        const x1 = 100 + r1 * Math.cos(rad)
        const y1 = 100 + r1 * Math.sin(rad)
        const x2 = 100 + r2 * Math.cos(rad)
        const y2 = 100 + r2 * Math.sin(rad)
        return (
          <line
            key={deg}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke={strokeColor}
            strokeWidth={isMajor ? 1.6 : isMid ? 1.1 : 0.7}
            opacity={isMajor ? 1 : isMid ? 0.75 : 0.4}
          />
        )
      })}

      {/* Cardinal letters */}
      {!watermark &&
        cardinals.map((c) => (
          <text
            key={c.label}
            x={c.x}
            y={c.y}
            textAnchor="middle"
            fill={c.label === 'N' ? 'var(--gold-light)' : strokeColor}
            fontSize="10"
            fontFamily="var(--font-body)"
            fontWeight="600"
            letterSpacing="0.1em"
          >
            {c.label}
          </text>
        ))}

      {/* Rotating compass needle */}
      <motion.g
        style={{ transformOrigin: '100px 100px' }}
        animate={{ rotate: needleAngle }}
        transition={
          reducedMotion
            ? { duration: 0.01 }
            : { type: 'spring', stiffness: 70, damping: 10, mass: 0.9 }
        }
      >
        <polygon points="100,32 106,100 100,92 94,100" fill="var(--gold-light)" />
        <polygon points="100,168 106,100 100,108 94,100" fill={secondaryColor} opacity="0.7" />
        <circle cx="100" cy="100" r="4" fill="var(--abyss)" stroke="var(--gold-light)" strokeWidth="1.5" />
      </motion.g>
    </svg>
  )
}
