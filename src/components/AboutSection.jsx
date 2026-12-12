import { Box, Container, Paper, Stack, Typography } from '@mui/material'
import LayersOutlinedIcon from '@mui/icons-material/LayersOutlined'
import VerifiedOutlinedIcon from '@mui/icons-material/VerifiedOutlined'
import StorageOutlinedIcon from '@mui/icons-material/StorageOutlined'
import IntegrationInstructionsOutlinedIcon from '@mui/icons-material/IntegrationInstructionsOutlined'
import { aboutContent, developerProfile } from '../data/portfolioData'
import { paletteTokens } from '../theme/theme'
import { MotionReveal, SectionHeader } from './SectionPrimitives'

const highlightIcons = [
  LayersOutlinedIcon,
  VerifiedOutlinedIcon,
  StorageOutlinedIcon,
  IntegrationInstructionsOutlinedIcon,
]

function AboutSection() {
  return (
    <Box
      component="section"
      id="about"
      sx={{
        py: { xs: 8, md: 11 },
        backgroundColor: paletteTokens.cardBackground,
        borderBottom: `1px solid ${paletteTokens.border}`,
      }}
    >
      <Container maxWidth="lg">
        <SectionHeader
          eyebrow="About"
          title={aboutContent.heading}
        />

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: '1.1fr 0.9fr' },
            gap: { xs: 4, md: 6 },
            alignItems: 'start',
          }}
        >
          <MotionReveal>
            <Stack spacing={2.25}>
              {aboutContent.paragraphs.map((paragraph, index) => (
                <Typography
                  key={index}
                  variant="body1"
                  sx={{
                    fontSize: { xs: '1rem', md: '1.05rem' },
                    color: index === 0 ? paletteTokens.darkText : paletteTokens.mutedText,
                    fontWeight: index === 0 ? 500 : 400,
                  }}
                >
                  {paragraph}
                </Typography>
              ))}

              <Paper
                variant="outlined"
                sx={{
                  mt: 1,
                  p: 2.5,
                  backgroundColor: paletteTokens.background,
                  borderColor: paletteTokens.border,
                  borderLeft: `3px solid ${paletteTokens.primaryBlue}`,
                  borderRadius: '6px',
                }}
              >
                <Typography
                  className="mono-text"
                  sx={{
                    fontSize: '0.74rem',
                    fontWeight: 500,
                    letterSpacing: '0.06em',
                    textTransform: 'uppercase',
                    color: paletteTokens.primaryBlue,
                    mb: 0.75,
                  }}
                >
                  Core Engineering Focus
                </Typography>
                <Typography variant="body2" sx={{ color: paletteTokens.darkText }}>
                  {developerProfile.summary}
                </Typography>
              </Paper>
            </Stack>
          </MotionReveal>

          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)' },
              gap: 2,
            }}
          >
            {aboutContent.highlights.map((item, idx) => {
              const IconComponent = highlightIcons[idx % highlightIcons.length]
              return (
                <MotionReveal key={item.title} delay={idx * 0.05}>
                  <Paper
                    variant="outlined"
                    sx={{
                      p: 2.5,
                      height: '100%',
                      borderRadius: '8px',
                      borderColor: paletteTokens.border,
                      backgroundColor: paletteTokens.cardBackground,
                      transition: 'border-color 180ms ease',
                      '&:hover': {
                        borderColor: paletteTokens.primaryBlue,
                      },
                    }}
                  >
                    <Box
                      sx={{
                        width: 36,
                        height: 36,
                        borderRadius: '6px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        backgroundColor: paletteTokens.primaryBlueTint,
                        color: paletteTokens.primaryBlue,
                        mb: 1.75,
                      }}
                    >
                      <IconComponent fontSize="small" />
                    </Box>
                    <Typography
                      variant="subtitle1"
                      sx={{
                        fontWeight: 600,
                        fontSize: '0.96rem',
                        color: paletteTokens.darkText,
                        mb: 0.75,
                      }}
                    >
                      {item.title}
                    </Typography>
                    <Typography variant="body2" sx={{ fontSize: '0.86rem' }}>
                      {item.detail}
                    </Typography>
                  </Paper>
                </MotionReveal>
              )
            })}
          </Box>
        </Box>
      </Container>
    </Box>
  )
}

export default AboutSection
