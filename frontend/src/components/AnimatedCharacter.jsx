import { useEffect, useRef, useState } from 'react'
import {
  AnimatePresence,
  motion,
  useAnimationControls,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react'
import heartYellow from '../assets/illustrations/decorations/heart-yellow-filled.webp'
import sparkleLarge from '../assets/illustrations/decorations/sparkle-large.webp'
import sparkleSmall from '../assets/illustrations/decorations/sparkle-small-right.webp'

const animationSettings = {
  float: { animate: { y: [0, -3, 0] }, duration: 5.2 },
  breathe: { animate: { scale: [1, 1.012, 1] }, duration: 3.6 },
  rock: { animate: { rotateZ: [-0.8, 0.8, -0.8] }, duration: 3.8 },
  still: { animate: { y: 0, scale: 1 }, duration: 0 },
}

function AnimatedCharacter({
  image,
  hoverImage,
  animationStyle = 'float',
  position = 'center',
  altText,
  hoverAltText,
  className = '',
  loading = 'lazy',
  onInteractionChange,
  celebrateOnInteract = false,
}) {
  const shouldReduceMotion = useReducedMotion()
  const animation = animationSettings[animationStyle] ?? animationSettings.float
  const [isHovered, setIsHovered] = useState(false)
  const [isTapped, setIsTapped] = useState(false)
  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)
  const springX = useSpring(pointerX, { stiffness: 150, damping: 22, mass: 0.35 })
  const springY = useSpring(pointerY, { stiffness: 150, damping: 22, mass: 0.35 })
  const x = useTransform(springX, [-1, 1], [-5, 5])
  const y = useTransform(springY, [-1, 1], [3, -3])
  const rotateX = useTransform(springY, [-1, 1], [1.5, -1.5])
  const rotateY = useTransform(springX, [-1, 1], [-2, 2])
  const gestureControls = useAnimationControls()
  const hoveredRef = useRef(false)
  const lastGestureAt = useRef(0)
  const tapTimer = useRef(null)
  const isInteracting = isHovered || isTapped
  const activeImage = isInteracting && hoverImage ? hoverImage : image
  const activeAlt = isInteracting && hoverImage ? hoverAltText || altText : altText

  useEffect(() => () => window.clearTimeout(tapTimer.current), [])

  const resetPointer = () => {
    pointerX.set(0)
    pointerY.set(0)
  }

  const startGesture = () => {
    if (shouldReduceMotion || Date.now() - lastGestureAt.current < 2400) return

    lastGestureAt.current = Date.now()
    gestureControls.start(
      celebrateOnInteract
        ? {
            y: [0, -7, 0, -3, 0],
            rotateZ: [0, -1.5, 1.5, -0.5, 0],
            transition: { duration: 0.9, ease: 'easeInOut' },
          }
        : {
            rotateZ: [0, -2, 2, 0],
            y: [0, -2, 0],
            transition: { duration: 0.72, ease: 'easeInOut' },
          },
    )
  }

  const handlePointerEnter = (event) => {
    if (event.pointerType === 'touch') return

    hoveredRef.current = true
    setIsHovered(true)
    onInteractionChange?.(true)
    window.clearTimeout(tapTimer.current)
    startGesture()
  }

  const handlePointerMove = (event) => {
    if (shouldReduceMotion || !['mouse', 'pen'].includes(event.pointerType)) return

    const bounds = event.currentTarget.getBoundingClientRect()
    pointerX.set(((event.clientX - bounds.left) / bounds.width) * 2 - 1)
    pointerY.set(((event.clientY - bounds.top) / bounds.height) * 2 - 1)
  }

  const handlePointerLeave = (event) => {
    if (event.pointerType === 'touch') return

    hoveredRef.current = false
    setIsHovered(false)
    resetPointer()
    if (!isTapped) onInteractionChange?.(false)
    gestureControls.start({
      y: 0,
      rotateZ: 0,
      transition: { type: 'spring', stiffness: 150, damping: 18 },
    })
  }

  const handleTap = () => {
    if (hoveredRef.current) return

    setIsTapped(true)
    onInteractionChange?.(true)
    startGesture()
    window.clearTimeout(tapTimer.current)
    tapTimer.current = window.setTimeout(() => {
      setIsTapped(false)
      onInteractionChange?.(false)
    }, 1400)
  }

  const handleBlur = () => {
    if (hoveredRef.current) return

    setIsTapped(false)
    onInteractionChange?.(false)
    window.clearTimeout(tapTimer.current)
  }

  return (
    <motion.div
      className={`animated-character position-${position} ${className}`.trim()}
      initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: shouldReduceMotion ? 0 : 0.65, ease: 'easeOut' }}
    >
      <motion.button
        className="animated-character-control"
        type="button"
        aria-label={altText}
        style={shouldReduceMotion ? undefined : { x, y, rotateX, rotateY }}
        onPointerEnter={handlePointerEnter}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        onClick={handleTap}
        onBlur={handleBlur}
      >
        <motion.div
          className="character-gesture-layer"
          animate={gestureControls}
          initial={false}
          aria-hidden="true"
        >
          <motion.div
            className="character-breath-layer"
            animate={shouldReduceMotion ? undefined : animation.animate}
            transition={{
              duration: shouldReduceMotion ? 0 : animation.duration,
              ease: 'easeInOut',
              repeat: shouldReduceMotion ? 0 : Infinity,
            }}
          >
            <AnimatePresence initial={false} mode="sync">
              <motion.img
                key={activeImage}
                className="animated-character-image"
                src={activeImage}
                alt={activeAlt}
                loading={loading}
                decoding="async"
                initial={shouldReduceMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: shouldReduceMotion ? 0 : 0.34, ease: 'easeInOut' }}
              />
            </AnimatePresence>
          </motion.div>
        </motion.div>

        <AnimatePresence>
          {celebrateOnInteract && isInteracting && (
            <>
              <motion.img
                className="character-celebration character-celebration-heart"
                src={heartYellow}
                alt=""
                aria-hidden="true"
                initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.65, y: 8, rotate: -12 }}
                animate={{ opacity: 1, scale: 1, y: -4, rotate: 5 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.7, y: -15 }}
                transition={{ duration: shouldReduceMotion ? 0 : 0.4, ease: 'easeOut' }}
              />
              <motion.img
                className="character-celebration character-celebration-sparkle"
                src={sparkleLarge}
                alt=""
                aria-hidden="true"
                initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.6, rotate: -20 }}
                animate={{ opacity: 0.9, scale: 1, rotate: 8 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.7, rotate: 24 }}
                transition={{ duration: shouldReduceMotion ? 0 : 0.42, delay: shouldReduceMotion ? 0 : 0.08 }}
              />
              <motion.img
                className="character-celebration character-celebration-small"
                src={sparkleSmall}
                alt=""
                aria-hidden="true"
                initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.5, rotate: 12 }}
                animate={{ opacity: 0.85, scale: 1, rotate: -6 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.6, rotate: -18 }}
                transition={{ duration: shouldReduceMotion ? 0 : 0.38, delay: shouldReduceMotion ? 0 : 0.14 }}
              />
            </>
          )}
        </AnimatePresence>
      </motion.button>
    </motion.div>
  )
}

export default AnimatedCharacter
