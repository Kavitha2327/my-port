import { Box, Button, Chip, Container, Link, Paper, Stack, Typography } from '@mui/material'
import ArrowForwardOutlinedIcon from '@mui/icons-material/ArrowForwardOutlined'
import DownloadOutlinedIcon from '@mui/icons-material/DownloadOutlined'
import GitHubIcon from '@mui/icons-material/GitHub'
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined'
import { motion, useReducedMotion } from 'framer-motion'
import { developerProfile } from '../data/portfolioData'
import { paletteTokens } from '../theme/theme'

const editorLines = [
  { num: '01', tokens: [{ text: 'const ', color: '#0b5299' }, { text: 'developer', color: '#303032' }, { text: ' = {', color: '#5a606b' }] },
  { num: '02', tokens: [{ text: '  name: ', color: '#5a606b' }, { text: "'Kavitha Rani Mulaparthi'", color: '#0b5299' }, { text: ',', color: '#5a606b' }] },
  { num: '03', tokens: [{ text: '  role: ', color: '#5a606b' }, { text: "'Full Stack Developer'", color: '#0b5299' }, { text: ',', color: '#5a606b' }] },
  { num: '04', tokens: [{ text: '  location: ', color: '#5a606b' }, { text: "'Kakinada, India'", color: '#d06c38' }, { text: ',', color: '#5a606b' }] },
  { num: '05', tokens: [{ text: '  stack: {', color: '#5a606b' }] },
  { num: '06', tokens: [{ text: '    frontend: ', color: '#5a606b' }, { text: "['React.js', 'Next.js', 'MUI']", color: '#be9337' }, { text: ',', color: '#5a606b' }] },
  { num: '07', tokens: [{ text: '    backend: ', color: '#5a606b' }, { text: "['Node.js', 'Express.js', 'REST']", color: '#be9337' }, { text: ',', color: '#5a606b' }] },
  { num: '08', tokens: [{ text: '    database: ', color: '#5a606b' }, { text: "['MongoDB', 'Mongoose', 'MySQL']", color: '#be9337' }, { text: ',', color: '#5a606b' }] },
  { num: '09', tokens: [{ text: '  },', color: '#5a606b' }] },
  { num: '10', tokens: [{ text: '  focus: ', color: '#5a606b' }, { text: "'Production Web Platforms & RBAC'", color: '#0b5299' }, { text: ',', color: '#5a606b' }] },
  { num: '11', tokens: [{ text: '};', color: '#5a606b' }] },
]

const architectureLayers = [
  { label: 'Client UI', tech: 'React / Next.js' },
  { label: 'Services', tech: 'Node / Express' },
  { label: 'Data Layer', tech: 'MongoDB / MySQL' },
]

function HeroSection() {
  const prefersReducedMotion = useReducedMotion()

  const handleExploreClick = (e) => {
    e.preventDefault()
    const projectsEl = document.getElementById('projects')
    if (projectsEl) {
      projectsEl.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <Box
      component="section"
      id="home"
      aria-label="Introduction"
      sx={{
        pt: { xs: 6, sm: 8, md: 10 },
        pb: { xs: 8, sm: 10, md: 12 },
        borderBottom: `1px solid ${paletteTokens.border}`,
      }}
    >
      <Container maxWidth="lg">
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: '1.15fr 0.85fr' },
            gap: { xs: 5, md: 6 },
            alignItems: 'center',
          }}
        >
          <Box
            component={motion.div}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <Stack direction="row" spacing={1.25} sx={{ alignItems: 'center', mb: 2 }}>
              <Box
                component="span"
                aria-hidden="true"
                sx={{
                  width: 24,
                  height: 2,
                  backgroundColor: paletteTokens.goldAccent,
                  display: 'inline-block',
                }}
              />
              <Typography
                className="mono-text"
                sx={{
                  fontSize: '0.8rem',
                  fontWeight: 500,
                  letterSpacing: '0.14em',
                  color: paletteTokens.primaryBlue,
                }}
              >
                {developerProfile.heroIntro}
              </Typography>
            </Stack>

            <Typography
              variant="h1"
              sx={{
                fontSize: { xs: '2.25rem', sm: '2.9rem', md: '3.35rem' },
                mb: 1.5,
              }}
            >
              {developerProfile.name}
            </Typography>

            <Typography
              variant="h2"
              component="p"
              sx={{
                fontSize: { xs: '1.2rem', sm: '1.45rem' },
                fontWeight: 600,
                color: paletteTokens.primaryBlue,
                mb: 2.5,
              }}
            >
              {developerProfile.title}
            </Typography>

            <Typography
              variant="body1"
              sx={{
                fontSize: { xs: '1rem', md: '1.08rem' },
                maxWidth: 560,
                mb: 4,
              }}
            >
              {developerProfile.heroDescription}
            </Typography>

            <Stack
              direction={{ xs: 'column', sm: 'row' }}
              spacing={1.5}
              sx={{ mb: 4 }}
            >
              <Button
                href="#projects"
                onClick={handleExploreClick}
                variant="contained"
                color="primary"
                endIcon={<ArrowForwardOutlinedIcon fontSize="small" />}
                sx={{ px: 3, py: 1.25 }}
              >
                Explore My Work
              </Button>
              <Button
                component="a"
                href={developerProfile.resumePath}
                download="Kavitha_Rani_Mulaparthi_Resume.pdf"
                variant="outlined"
                color="primary"
                startIcon={<DownloadOutlinedIcon fontSize="small" />}
                sx={{ px: 3, py: 1.25 }}
              >
                Download Resume
              </Button>
            </Stack>

            <Stack
              direction="row"
              useFlexGap
              spacing={2.5}
              sx={{
                flexWrap: 'wrap',
                alignItems: 'center',
                pt: 3,
                borderTop: `1px solid ${paletteTokens.border}`,
              }}
            >
              <Link
                href={developerProfile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                underline="none"
                sx={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 1,
                  fontSize: '0.9rem',
                  fontWeight: 600,
                  color: paletteTokens.darkText,
                  transition: 'color 160ms ease',
                  '&:hover': {
                    color: paletteTokens.primaryBlue,
                  },
                }}
              >
                <GitHubIcon sx={{ fontSize: 19 }} />
                <span>GitHub</span>
              </Link>

              <Box
                aria-hidden="true"
                sx={{
                  width: 4,
                  height: 4,
                  borderRadius: '50%',
                  backgroundColor: paletteTokens.border,
                }}
              />

              <Stack direction="row" spacing={0.75} sx={{ alignItems: 'center' }}>
                <LocationOnOutlinedIcon sx={{ fontSize: 18, color: paletteTokens.mutedText }} />
                <Typography variant="body2" sx={{ fontSize: '0.88rem' }}>
                  {developerProfile.location}
                </Typography>
              </Stack>
            </Stack>
          </Box>

          <Box
            component={motion.div}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <Paper
              variant="outlined"
              sx={{
                backgroundColor: paletteTokens.cardBackground,
                borderColor: paletteTokens.border,
                borderRadius: '8px',
                overflow: 'hidden',
              }}
            >
              <Box
                sx={{
                  px: 2.25,
                  py: 1.5,
                  backgroundColor: paletteTokens.subtleSurface,
                  borderBottom: `1px solid ${paletteTokens.border}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
                  <Box sx={{ width: 9, height: 9, borderRadius: '50%', backgroundColor: '#D1D5DB' }} />
                  <Box sx={{ width: 9, height: 9, borderRadius: '50%', backgroundColor: '#D1D5DB' }} />
                  <Box sx={{ width: 9, height: 9, borderRadius: '50%', backgroundColor: '#D1D5DB' }} />
                  <Typography
                    className="mono-text"
                    sx={{
                      ml: 1,
                      fontSize: '0.76rem',
                      fontWeight: 500,
                      color: paletteTokens.darkText,
                    }}
                  >
                    developer.config.js
                  </Typography>
                </Stack>
                <Chip
                  label="MERN Stack"
                  size="small"
                  sx={{
                    height: 22,
                    fontSize: '0.72rem',
                    fontWeight: 600,
                    backgroundColor: paletteTokens.primaryBlueTint,
                    color: paletteTokens.primaryBlue,
                  }}
                />
              </Box>

              <Box
                sx={{
                  px: { xs: 2, sm: 2.75 },
                  py: 2.5,
                  overflowX: 'auto',
                }}
              >
                {editorLines.map((line) => (
                  <Box
                    key={line.num}
                    sx={{
                      display: 'flex',
                      alignItems: 'baseline',
                      lineHeight: 1.8,
                      whiteSpace: 'pre',
                    }}
                  >
                    <Typography
                      component="span"
                      className="mono-text"
                      sx={{
                        width: 28,
                        flexShrink: 0,
                        fontSize: '0.75rem',
                        color: '#9CA3AF',
                        userSelect: 'none',
                      }}
                    >
                      {line.num}
                    </Typography>
                    <Typography
                      component="code"
                      className="mono-text"
                      sx={{ fontSize: { xs: '0.76rem', sm: '0.8rem' } }}
                    >
                      {line.tokens.map((token, idx) => (
                        <Box component="span" key={idx} sx={{ color: token.color }}>
                          {token.text}
                        </Box>
                      ))}
                    </Typography>
                  </Box>
                ))}
              </Box>

              <Box
                sx={{
                  px: 2.25,
                  py: 1.75,
                  borderTop: `1px solid ${paletteTokens.border}`,
                  backgroundColor: paletteTokens.background,
                  display: 'grid',
                  gridTemplateColumns: 'repeat(3, 1fr)',
                  gap: 1.5,
                }}
              >
                {architectureLayers.map((layer) => (
                  <Box key={layer.label}>
                    <Typography
                      className="mono-text"
                      sx={{
                        fontSize: '0.68rem',
                        textTransform: 'uppercase',
                        letterSpacing: '0.06em',
                        color: paletteTokens.mutedText,
                        mb: 0.25,
                      }}
                    >
                      {layer.label}
                    </Typography>
                    <Typography
                      sx={{
                        fontSize: '0.78rem',
                        fontWeight: 600,
                        color: paletteTokens.darkText,
                      }}
                    >
                      {layer.tech}
                    </Typography>
                  </Box>
                ))}
              </Box>
            </Paper>
          </Box>
        </Box>
      </Container>
    </Box>
  )
}

export default HeroSection
