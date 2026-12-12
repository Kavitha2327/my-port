import { Box, Chip, Container, Paper, Stack, Typography } from '@mui/material'
import WorkOutlineOutlinedIcon from '@mui/icons-material/WorkOutlineOutlined'
import { experienceList } from '../data/portfolioData'
import { paletteTokens } from '../theme/theme'
import { MotionReveal, SectionHeader } from './SectionPrimitives'

function ExperienceSection() {
  return (
    <Box
      component="section"
      id="experience"
      sx={{
        py: { xs: 8, md: 11 },
        backgroundColor: paletteTokens.background,
        borderBottom: `1px solid ${paletteTokens.border}`,
      }}
    >
      <Container maxWidth="lg">
        <SectionHeader
          eyebrow="Experience"
          title="Professional Experience"
          subtitle="Designing, building, and maintaining production web platforms and client-facing applications."
        />

        <Box
          sx={{
            position: 'relative',
            pl: { xs: 0, md: 4 },
            '&::before': {
              content: '""',
              display: { xs: 'none', md: 'block' },
              position: 'absolute',
              left: 7,
              top: 12,
              bottom: 12,
              width: '1px',
              backgroundColor: paletteTokens.border,
            },
          }}
        >
          <Stack spacing={3.5}>
            {experienceList.map((item, idx) => {
              const isCurrent = item.type === 'Current Role'
              return (
                <MotionReveal key={item.id} delay={idx * 0.08}>
                  <Box sx={{ position: 'relative' }}>
                    <Box
                      aria-hidden="true"
                      sx={{
                        display: { xs: 'none', md: 'block' },
                        position: 'absolute',
                        left: -32,
                        top: 26,
                        width: 15,
                        height: 15,
                        borderRadius: '50%',
                        backgroundColor: isCurrent
                          ? paletteTokens.primaryBlue
                          : paletteTokens.cardBackground,
                        border: `2px solid ${
                          isCurrent ? paletteTokens.primaryBlue : paletteTokens.goldAccent
                        }`,
                      }}
                    />

                    <Paper
                      variant="outlined"
                      sx={{
                        p: { xs: 2.75, sm: 3.5 },
                        borderRadius: '8px',
                        borderColor: paletteTokens.border,
                        backgroundColor: paletteTokens.cardBackground,
                      }}
                    >
                      <Stack
                        direction={{ xs: 'column', sm: 'row' }}
                        spacing={1.5}
                        sx={{
                          justifyContent: 'space-between',
                          alignItems: { xs: 'flex-start', sm: 'center' },
                          pb: 2.25,
                          mb: 2.25,
                          borderBottom: `1px solid ${paletteTokens.border}`,
                        }}
                      >
                        <Box>
                          <Stack direction="row" spacing={1} sx={{ alignItems: 'center', mb: 0.5 }}>
                            <WorkOutlineOutlinedIcon
                              sx={{ fontSize: 18, color: paletteTokens.primaryBlue }}
                            />
                            <Typography variant="h3" sx={{ fontSize: { xs: '1.15rem', sm: '1.28rem' } }}>
                              {item.role}
                            </Typography>
                          </Stack>
                          <Typography
                            sx={{
                              fontSize: '0.96rem',
                              fontWeight: 500,
                              color: paletteTokens.mutedText,
                            }}
                          >
                            {item.organization}
                          </Typography>
                        </Box>

                        <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
                          <Chip
                            label={item.period}
                            size="small"
                            className="mono-text"
                            sx={{
                              fontSize: '0.76rem',
                              fontWeight: 500,
                              backgroundColor: isCurrent
                                ? paletteTokens.primaryBlueTint
                                : paletteTokens.goldTint,
                              color: isCurrent
                                ? paletteTokens.primaryBlue
                                : '#8B691E',
                            }}
                          />
                        </Stack>
                      </Stack>

                      <Box
                        component="ul"
                        sx={{
                          m: 0,
                          pl: 0,
                          listStyle: 'none',
                          display: 'grid',
                          gridTemplateColumns: { xs: '1fr', md: 'repeat(2, 1fr)' },
                          gap: 1.25,
                        }}
                      >
                        {item.responsibilities.map((resp) => (
                          <Box
                            component="li"
                            key={resp}
                            sx={{
                              display: 'flex',
                              alignItems: 'flex-start',
                              gap: 1.25,
                            }}
                          >
                            <Box
                              component="span"
                              aria-hidden="true"
                              sx={{
                                width: 6,
                                height: 6,
                                borderRadius: '1px',
                                backgroundColor: isCurrent
                                  ? paletteTokens.primaryBlue
                                  : paletteTokens.goldAccent,
                                mt: '9px',
                                flexShrink: 0,
                              }}
                            />
                            <Typography variant="body2" sx={{ fontSize: '0.93rem', color: paletteTokens.darkText }}>
                              {resp}
                            </Typography>
                          </Box>
                        ))}
                      </Box>
                    </Paper>
                  </Box>
                </MotionReveal>
              )
            })}
          </Stack>
        </Box>
      </Container>
    </Box>
  )
}

export default ExperienceSection
