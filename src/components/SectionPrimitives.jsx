import { Box, Typography } from '@mui/material'
import { motion, useReducedMotion } from 'framer-motion'
import { paletteTokens } from '../theme/theme'

export function SectionHeader({ eyebrow, title, subtitle }) {
  const prefersReducedMotion = useReducedMotion()

  return (
    <Box
      component={motion.div}
      initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      sx={{ mb: { xs: 4, md: 5.5 }, maxWidth: 680 }}
    >
      {eyebrow && (
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25, mb: 1.25 }}>
          <Box
            component="span"
            aria-hidden="true"
            sx={{
              width: 20,
              height: 2,
              backgroundColor: paletteTokens.goldAccent,
              display: 'inline-block',
            }}
          />
          <Typography
            component="span"
            className="mono-text"
            sx={{
              fontSize: '0.78rem',
              fontWeight: 500,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color: paletteTokens.primaryBlue,
            }}
          >
            {eyebrow}
          </Typography>
        </Box>
      )}
      <Typography
        variant="h2"
        sx={{
          fontSize: { xs: '1.75rem', sm: '2.1rem', md: '2.35rem' },
          mb: subtitle ? 1.5 : 0,
        }}
      >
        {title}
      </Typography>
      {subtitle && (
        <Typography variant="body1" sx={{ fontSize: { xs: '0.975rem', md: '1.05rem' } }}>
          {subtitle}
        </Typography>
      )}
    </Box>
  )
}

export function MotionReveal({ children, delay = 0, sx = {} }) {
  const prefersReducedMotion = useReducedMotion()

  return (
    <Box
      component={motion.div}
      initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] }}
      sx={sx}
    >
      {children}
    </Box>
  )
}
