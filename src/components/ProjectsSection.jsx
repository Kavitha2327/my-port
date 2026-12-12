import { useState } from 'react'
import {
  Box,
  Button,
  Chip,
  Container,
  Dialog,
  DialogContent,
  DialogTitle,
  Divider,
  IconButton,
  Paper,
  Stack,
  Typography,
} from '@mui/material'
import ArrowOutwardOutlinedIcon from '@mui/icons-material/ArrowOutwardOutlined'
import CloseIcon from '@mui/icons-material/Close'
import CheckCircleOutlineOutlinedIcon from '@mui/icons-material/CheckCircleOutlineOutlined'
import GitHubIcon from '@mui/icons-material/GitHub'
import LockOutlinedIcon from '@mui/icons-material/LockOutlined'
import { motion, useReducedMotion } from 'framer-motion'
import { developerProfile, featuredProjects } from '../data/portfolioData'
import { paletteTokens } from '../theme/theme'
import { MotionReveal, SectionHeader } from './SectionPrimitives'

function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState(null)
  const prefersReducedMotion = useReducedMotion()

  return (
    <Box
      component="section"
      id="projects"
      sx={{
        py: { xs: 8, md: 11 },
        backgroundColor: paletteTokens.background,
        borderBottom: `1px solid ${paletteTokens.border}`,
      }}
    >
      <Container maxWidth="lg">
        <Stack
          direction={{ xs: 'column', md: 'row' }}
          spacing={2}
          sx={{
            justifyContent: 'space-between',
            alignItems: { xs: 'flex-start', md: 'flex-end' },
            mb: { xs: 4, md: 5.5 },
          }}
        >
          <Box sx={{ '& > div': { mb: 0 } }}>
            <SectionHeader
              eyebrow="Featured Projects"
              title="Selected Engineering Work"
              subtitle="Production platforms and independent applications focused on reliability, structured workflows, and clean interfaces."
            />
          </Box>

          <Button
            component="a"
            href={developerProfile.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            variant="outlined"
            color="primary"
            startIcon={<GitHubIcon fontSize="small" />}
            endIcon={<ArrowOutwardOutlinedIcon sx={{ fontSize: 16 }} />}
            sx={{ flexShrink: 0 }}
          >
            GitHub Profile
          </Button>
        </Stack>

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: 'repeat(2, 1fr)' },
            gap: 3,
          }}
        >
          {featuredProjects.map((project, idx) => {
            const isFullWidth = idx === featuredProjects.length - 1 && featuredProjects.length % 2 === 1
            return (
              <MotionReveal
                key={project.id}
                delay={idx * 0.05}
                sx={{
                  gridColumn: isFullWidth ? { xs: 'auto', md: '1 / -1' } : 'auto',
                  height: '100%',
                }}
              >
                <Paper
                  component={motion.article}
                  whileHover={prefersReducedMotion ? undefined : { y: -3 }}
                  transition={{ duration: 0.2, ease: 'easeOut' }}
                  variant="outlined"
                  sx={{
                    p: { xs: 2.75, sm: 3.5 },
                    height: '100%',
                    borderRadius: '8px',
                    borderColor: paletteTokens.border,
                    backgroundColor: paletteTokens.cardBackground,
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    transition: 'border-color 180ms ease, box-shadow 180ms ease',
                    '&:hover': {
                      borderColor: paletteTokens.primaryBlue,
                      boxShadow: '0 8px 24px rgba(11, 82, 153, 0.06)',
                    },
                  }}
                >
                  <Box>
                    <Stack
                      direction="row"
                      spacing={1.5}
                      sx={{
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        mb: 2,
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
                        }}
                      >
                        {project.category}
                      </Typography>

                      <Chip
                        label={project.scope}
                        size="small"
                        sx={{
                          height: 24,
                          fontSize: '0.72rem',
                          fontWeight: 600,
                          backgroundColor: project.featured
                            ? paletteTokens.goldTint
                            : paletteTokens.subtleSurface,
                          color: project.featured ? '#8B691E' : paletteTokens.mutedText,
                        }}
                      />
                    </Stack>

                    <Typography
                      variant="h3"
                      sx={{
                        fontSize: { xs: '1.2rem', sm: '1.3rem' },
                        mb: 1.25,
                      }}
                    >
                      {project.title}
                    </Typography>

                    <Typography
                      variant="body2"
                      sx={{
                        fontSize: '0.95rem',
                        color: paletteTokens.mutedText,
                        mb: 2.5,
                      }}
                    >
                      {project.description}
                    </Typography>

                    <Box sx={{ mb: 2.5 }}>
                      <Typography
                        className="mono-text"
                        sx={{
                          fontSize: '0.72rem',
                          textTransform: 'uppercase',
                          letterSpacing: '0.06em',
                          color: paletteTokens.mutedText,
                          mb: 1,
                        }}
                      >
                        Key Contributions
                      </Typography>
                      <Stack spacing={0.75}>
                        {project.highlights.map((highlight) => (
                          <Stack
                            key={highlight}
                            direction="row"
                            spacing={1}
                            sx={{ alignItems: 'flex-start' }}
                          >
                            <CheckCircleOutlineOutlinedIcon
                              sx={{
                                fontSize: 16,
                                color: paletteTokens.primaryBlue,
                                mt: '3px',
                                flexShrink: 0,
                              }}
                            />
                            <Typography
                              variant="body2"
                              sx={{ fontSize: '0.88rem', color: paletteTokens.darkText }}
                            >
                              {highlight}
                            </Typography>
                          </Stack>
                        ))}
                      </Stack>
                    </Box>
                  </Box>

                  <Box>
                    <Divider sx={{ mb: 2, borderColor: paletteTokens.border }} />

                    <Stack
                      direction={{ xs: 'column', sm: 'row' }}
                      spacing={2}
                      sx={{
                        justifyContent: 'space-between',
                        alignItems: { xs: 'flex-start', sm: 'center' },
                      }}
                    >
                      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75 }}>
                        {project.stack.map((tech) => (
                          <Chip
                            key={tech}
                            label={tech}
                            size="small"
                            sx={{
                              height: 26,
                              fontSize: '0.75rem',
                              fontWeight: 500,
                              backgroundColor: paletteTokens.subtleSurface,
                              color: paletteTokens.darkText,
                            }}
                          />
                        ))}
                      </Box>

                      <Button
                        size="small"
                        variant="outlined"
                        onClick={() => setSelectedProject(project)}
                        sx={{
                          flexShrink: 0,
                          px: 1.75,
                          py: 0.65,
                          fontSize: '0.82rem',
                        }}
                      >
                        Project Details
                      </Button>
                    </Stack>
                  </Box>
                </Paper>
              </MotionReveal>
            )
          })}
        </Box>
      </Container>

      <Dialog
        open={Boolean(selectedProject)}
        onClose={() => setSelectedProject(null)}
        maxWidth="sm"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: '8px',
            border: `1px solid ${paletteTokens.border}`,
          },
        }}
      >
        {selectedProject && (
          <>
            <DialogTitle
              sx={{
                display: 'flex',
                alignItems: 'flex-start',
                justifyContent: 'space-between',
                gap: 2,
                pb: 1.5,
                borderBottom: `1px solid ${paletteTokens.border}`,
              }}
            >
              <Box>
                <Typography
                  className="mono-text"
                  sx={{
                    fontSize: '0.72rem',
                    fontWeight: 500,
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    color: paletteTokens.primaryBlue,
                    mb: 0.5,
                  }}
                >
                  {selectedProject.category}
                </Typography>
                <Typography variant="h3" sx={{ fontSize: '1.25rem' }}>
                  {selectedProject.title}
                </Typography>
              </Box>
              <IconButton
                aria-label="Close project details"
                onClick={() => setSelectedProject(null)}
                size="small"
              >
                <CloseIcon fontSize="small" />
              </IconButton>
            </DialogTitle>

            <DialogContent sx={{ pt: 2.5, pb: 3 }}>
              <Stack spacing={2.5}>
                <Typography variant="body1" sx={{ color: paletteTokens.darkText, fontSize: '0.96rem' }}>
                  {selectedProject.description}
                </Typography>

                <Box>
                  <Typography
                    className="mono-text"
                    sx={{
                      fontSize: '0.74rem',
                      textTransform: 'uppercase',
                      letterSpacing: '0.06em',
                      color: paletteTokens.mutedText,
                      mb: 1.25,
                    }}
                  >
                    Key Contributions
                  </Typography>
                  <Stack spacing={1}>
                    {selectedProject.highlights.map((item) => (
                      <Stack key={item} direction="row" spacing={1} sx={{ alignItems: 'flex-start' }}>
                        <CheckCircleOutlineOutlinedIcon
                          sx={{ fontSize: 17, color: paletteTokens.primaryBlue, mt: '3px' }}
                        />
                        <Typography variant="body2" sx={{ color: paletteTokens.darkText }}>
                          {item}
                        </Typography>
                      </Stack>
                    ))}
                  </Stack>
                </Box>

                <Box>
                  <Typography
                    className="mono-text"
                    sx={{
                      fontSize: '0.74rem',
                      textTransform: 'uppercase',
                      letterSpacing: '0.06em',
                      color: paletteTokens.mutedText,
                      mb: 1,
                    }}
                  >
                    Focus & Stack
                  </Typography>
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75 }}>
                    {selectedProject.stack.map((tag) => (
                      <Chip
                        key={tag}
                        label={tag}
                        size="small"
                        sx={{
                          backgroundColor: paletteTokens.subtleSurface,
                          color: paletteTokens.darkText,
                          fontSize: '0.78rem',
                        }}
                      />
                    ))}
                  </Box>
                </Box>

                <Paper
                  variant="outlined"
                  sx={{
                    p: 1.75,
                    backgroundColor: paletteTokens.background,
                    borderColor: paletteTokens.border,
                    borderRadius: '6px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1.25,
                  }}
                >
                  <LockOutlinedIcon sx={{ fontSize: 18, color: paletteTokens.mutedText }} />
                  <Typography variant="body2" sx={{ fontSize: '0.83rem' }}>
                    Public live deployment or repository link is not exposed for this project.
                  </Typography>
                </Paper>
              </Stack>
            </DialogContent>
          </>
        )}
      </Dialog>
    </Box>
  )
}

export default ProjectsSection
