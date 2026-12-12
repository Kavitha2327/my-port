import { useState } from 'react'
import { Box, Button, Container, Link, Paper, Stack, Typography } from '@mui/material'
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined'
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined'
import GitHubIcon from '@mui/icons-material/GitHub'
import ContentCopyOutlinedIcon from '@mui/icons-material/ContentCopyOutlined'
import CheckOutlinedIcon from '@mui/icons-material/CheckOutlined'
import ArrowOutwardOutlinedIcon from '@mui/icons-material/ArrowOutwardOutlined'
import { contactInfo } from '../data/portfolioData'
import { paletteTokens } from '../theme/theme'
import { MotionReveal, SectionHeader } from './SectionPrimitives'

function ContactSection() {
  const [copied, setCopied] = useState(false)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contactInfo.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    } catch {
      setCopied(false)
    }
  }

  return (
    <Box
      component="section"
      id="contact"
      sx={{
        py: { xs: 8, md: 11 },
        backgroundColor: paletteTokens.cardBackground,
      }}
    >
      <Container maxWidth="lg">
        <SectionHeader
          eyebrow="Contact"
          title={contactInfo.heading}
          subtitle={contactInfo.description}
        />

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' },
            gap: 2.5,
          }}
        >
          <MotionReveal delay={0}>
            <Paper
              variant="outlined"
              sx={{
                p: 3,
                height: '100%',
                borderRadius: '8px',
                borderColor: paletteTokens.border,
                backgroundColor: paletteTokens.background,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: 2.5,
              }}
            >
              <Box>
                <Box
                  sx={{
                    width: 38,
                    height: 38,
                    borderRadius: '6px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundColor: paletteTokens.primaryBlueTint,
                    color: paletteTokens.primaryBlue,
                    mb: 2,
                  }}
                >
                  <EmailOutlinedIcon fontSize="small" />
                </Box>
                <Typography
                  className="mono-text"
                  sx={{
                    fontSize: '0.74rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.06em',
                    color: paletteTokens.mutedText,
                    mb: 0.75,
                  }}
                >
                  Email
                </Typography>
                <Link
                  href={`mailto:${contactInfo.email}`}
                  underline="hover"
                  sx={{
                    fontSize: '1rem',
                    fontWeight: 600,
                    color: paletteTokens.darkText,
                    wordBreak: 'break-word',
                    '&:hover': {
                      color: paletteTokens.primaryBlue,
                    },
                  }}
                >
                  {contactInfo.email}
                </Link>
              </Box>

              <Stack direction="row" spacing={1}>
                <Button
                  component="a"
                  href={`mailto:${contactInfo.email}`}
                  variant="contained"
                  color="primary"
                  size="small"
                  sx={{ fontSize: '0.82rem' }}
                >
                  Send Email
                </Button>
                <Button
                  variant="outlined"
                  color="primary"
                  size="small"
                  onClick={handleCopyEmail}
                  startIcon={
                    copied ? (
                      <CheckOutlinedIcon sx={{ fontSize: 16 }} />
                    ) : (
                      <ContentCopyOutlinedIcon sx={{ fontSize: 15 }} />
                    )
                  }
                  sx={{ fontSize: '0.82rem' }}
                >
                  {copied ? 'Copied' : 'Copy'}
                </Button>
              </Stack>
            </Paper>
          </MotionReveal>

          <MotionReveal delay={0.06}>
            <Paper
              variant="outlined"
              sx={{
                p: 3,
                height: '100%',
                borderRadius: '8px',
                borderColor: paletteTokens.border,
                backgroundColor: paletteTokens.background,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: 2.5,
              }}
            >
              <Box>
                <Box
                  sx={{
                    width: 38,
                    height: 38,
                    borderRadius: '6px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundColor: paletteTokens.goldTint,
                    color: '#8B691E',
                    mb: 2,
                  }}
                >
                  <LocationOnOutlinedIcon fontSize="small" />
                </Box>
                <Typography
                  className="mono-text"
                  sx={{
                    fontSize: '0.74rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.06em',
                    color: paletteTokens.mutedText,
                    mb: 0.75,
                  }}
                >
                  Location
                </Typography>
                <Typography
                  sx={{
                    fontSize: '1rem',
                    fontWeight: 600,
                    color: paletteTokens.darkText,
                  }}
                >
                  {contactInfo.location}
                </Typography>
              </Box>

              <Typography variant="body2" sx={{ fontSize: '0.85rem' }}>
                Available for web development collaborations and full-stack engineering opportunities.
              </Typography>
            </Paper>
          </MotionReveal>

          <MotionReveal delay={0.12}>
            <Paper
              variant="outlined"
              sx={{
                p: 3,
                height: '100%',
                borderRadius: '8px',
                borderColor: paletteTokens.border,
                backgroundColor: paletteTokens.background,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: 2.5,
              }}
            >
              <Box>
                <Box
                  sx={{
                    width: 38,
                    height: 38,
                    borderRadius: '6px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundColor: paletteTokens.primaryBlueTint,
                    color: paletteTokens.primaryBlue,
                    mb: 2,
                  }}
                >
                  <GitHubIcon fontSize="small" />
                </Box>
                <Typography
                  className="mono-text"
                  sx={{
                    fontSize: '0.74rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.06em',
                    color: paletteTokens.mutedText,
                    mb: 0.75,
                  }}
                >
                  GitHub
                </Typography>
                <Link
                  href={contactInfo.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  underline="hover"
                  sx={{
                    fontSize: '1rem',
                    fontWeight: 600,
                    color: paletteTokens.darkText,
                    '&:hover': {
                      color: paletteTokens.primaryBlue,
                    },
                  }}
                >
                  {contactInfo.githubHandle}
                </Link>
              </Box>

              <Box>
                <Button
                  component="a"
                  href={contactInfo.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="outlined"
                  color="primary"
                  size="small"
                  endIcon={<ArrowOutwardOutlinedIcon sx={{ fontSize: 16 }} />}
                  sx={{ fontSize: '0.82rem' }}
                >
                  Visit GitHub
                </Button>
              </Box>
            </Paper>
          </MotionReveal>
        </Box>
      </Container>
    </Box>
  )
}

export default ContactSection
