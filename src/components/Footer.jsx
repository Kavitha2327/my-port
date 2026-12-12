import { Box, Container, Link, Stack, Typography } from '@mui/material'
import GitHubIcon from '@mui/icons-material/GitHub'
import { developerProfile } from '../data/portfolioData'
import { paletteTokens } from '../theme/theme'

const CURRENT_YEAR = new Date().getFullYear()

function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        py: 4,
        backgroundColor: paletteTokens.background,
        borderTop: `1px solid ${paletteTokens.border}`,
      }}
    >
      <Container maxWidth="lg">
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          spacing={2}
          sx={{
            justifyContent: 'space-between',
            alignItems: { xs: 'flex-start', sm: 'center' },
          }}
        >
          <Box>
            <Typography
              sx={{
                fontWeight: 700,
                fontSize: '0.98rem',
                color: paletteTokens.darkText,
              }}
            >
              {developerProfile.name}
            </Typography>
            <Typography variant="body2" sx={{ fontSize: '0.85rem' }}>
              {developerProfile.title}
            </Typography>
          </Box>

          <Stack
            direction={{ xs: 'column', sm: 'row' }}
            spacing={{ xs: 1, sm: 3 }}
            sx={{
              alignItems: { xs: 'flex-start', sm: 'center' },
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
                gap: 0.75,
                fontSize: '0.86rem',
                fontWeight: 600,
                color: paletteTokens.darkText,
                '&:hover': {
                  color: paletteTokens.primaryBlue,
                },
              }}
            >
              <GitHubIcon sx={{ fontSize: 17 }} />
              <span>GitHub</span>
            </Link>

            <Typography variant="body2" sx={{ fontSize: '0.84rem' }}>
              &copy; {CURRENT_YEAR} {developerProfile.name}. All rights reserved.
            </Typography>
          </Stack>
        </Stack>
      </Container>
    </Box>
  )
}

export default Footer
