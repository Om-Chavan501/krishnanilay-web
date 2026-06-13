import { useReveal } from '../hooks/useReveal'

/**
 * Wraps children in a scroll-triggered fade+rise reveal.
 * delay (ms): stagger when used in lists. as: render tag (default div).
 */
export default function Reveal({ children, delay = 0, as: As = 'div', className = '', y = 24 }) {
  const [ref, shown] = useReveal()
  return (
    <As
      ref={ref}
      style={{
        transform: shown ? 'translateY(0)' : `translateY(${y}px)`,
        opacity: shown ? 1 : 0,
        transition: `transform 900ms cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms, opacity 800ms ease-out ${delay}ms`,
        willChange: 'transform, opacity',
      }}
      className={className}
    >
      {children}
    </As>
  )
}
