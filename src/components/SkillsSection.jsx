import { Box, Container, Stack, Typography } from '@mui/material'
import WebOutlinedIcon from '@mui/icons-material/WebOutlined'
import DnsOutlinedIcon from '@mui/icons-material/DnsOutlined'
import StorageOutlinedIcon from '@mui/icons-material/StorageOutlined'
import BuildOutlinedIcon from '@mui/icons-material/BuildOutlined'
import CloudQueueOutlinedIcon from '@mui/icons-material/CloudQueueOutlined'
import SecurityOutlinedIcon from '@mui/icons-material/SecurityOutlined'
import { skillCategories } from '../data/portfolioData'
import { paletteTokens } from '../theme/theme'
import { MotionReveal, SectionHeader } from './SectionPrimitives'

const categoryIconMap = {
  frontend: WebOutlinedIcon,
  backend: DnsOutlinedIcon,
  database: StorageOutlinedIcon,
  tools: BuildOutlinedIcon,
  deployment: CloudQueueOutlinedIcon,
  other: SecurityOutlinedIcon,
}

const accentColorMap = {
  blue: paletteTokens.primaryBlue,
  gold: paletteTokens.goldAccent,
  orange: paletteTokens.orangeAccent,
}

function SkillsSection() {
  return (
    <Box
      component="section"
      id="skills"
      sx={{
        py: { xs: 8, md: 11 },
        backgroundColor: paletteTokens.cardBackground,
        borderBottom: `1px solid ${paletteTokens.border}`,
      }}
    >
      <Container maxWidth="lg">
        <SectionHeader
          eyebrow="Technical Skills"
          title="Technologies & Engineering Toolkit"
          subtitle="Core technologies, tools, and deployment workflows used to build and ship production web applications."
        />

        <MotionReveal>
          <Box
            sx={{
              borderTop: `1px solid ${paletteTokens.border}`,
            }}
          >
            {skillCategories.map((group) => {
              const IconComponent = categoryIconMap[group.id] || BuildOutlinedIcon
              const accentColor = accentColorMap[group.accent] || paletteTokens.primaryBlue

              return (
                <Box
                  key={group.id}
                  sx={{
                    display: 'grid',
                    gridTemplateColumns: { xs: '1fr', md: '260px 1fr' },
                    gap: { xs: 2, md: 4 },
                    alignItems: { xs: 'start', md: 'center' },
                    py: { xs: 2.75, md: 3.25 },
                    borderBottom: `1px solid ${paletteTokens.border}`,
                    transition: 'background-color 160ms ease',
                    '&:hover': {
                      backgroundColor: 'rgba(248, 249, 251, 0.65)',
                    },
                  }}
                >
                  <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center' }}>
                    <IconComponent sx={{ fontSize: 19, color: accentColor, flexShrink: 0 }} />
                    <Typography
                      variant="h3"
                      sx={{
                        fontSize: '1.02rem',
                        fontWeight: 600,
                        color: paletteTokens.darkText,
                      }}
                    >
                      {group.category}
                    </Typography>
                  </Stack>

                  <Box
                    sx={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      gap: 1.1,
                    }}
                  >
                    {group.items.map((skill) => (
                      <Box
                        key={skill}
                        sx={{
                          px: 1.65,
                          py: 0.7,
                          borderRadius: '6px',
                          backgroundColor: paletteTokens.background,
                          border: `1px solid ${paletteTokens.border}`,
                          fontSize: '0.86rem',
                          fontWeight: 500,
                          color: paletteTokens.darkText,
                          lineHeight: 1.3,
                          transition: 'border-color 160ms ease, color 160ms ease, background-color 160ms ease',
                          '&:hover': {
                            borderColor: paletteTokens.primaryBlue,
                            backgroundColor: paletteTokens.cardBackground,
                            color: paletteTokens.primaryBlue,
                          },
                        }}
                      >
                        {skill}
                      </Box>
                    ))}
                  </Box>
                </Box>
              )
            })}
          </Box>
        </MotionReveal>
      </Container>
    </Box>
  )
}

export default SkillsSection
