import { useEffect, useState } from 'react'
import {
  AppBar,
  Box,
  Button,
  Container,
  Drawer,
  IconButton,
  Link,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Stack,
  Toolbar,
  Typography,
} from '@mui/material'
import MenuIcon from '@mui/icons-material/Menu'
import CloseIcon from '@mui/icons-material/Close'
import DownloadOutlinedIcon from '@mui/icons-material/DownloadOutlined'
import { developerProfile, navigationItems } from '../data/portfolioData'
import { paletteTokens } from '../theme/theme'

function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const sections = navigationItems
      .map((item) => document.getElementById(item.id))
      .filter(Boolean)

    if (!sections.length) return undefined

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)

        if (visible.length > 0) {
          setActiveSection(visible[0].target.id)
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  const scrollToSection = (sectionId) => {
    const target = document.getElementById(sectionId)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
      setActiveSection(sectionId)
    }
    setMobileOpen(false)
  }

  return (
    <>
      <AppBar
        position="sticky"
        color="transparent"
        elevation={0}
        sx={{
          backgroundColor: isScrolled ? 'rgba(248, 249, 251, 0.92)' : paletteTokens.background,
          backdropFilter: isScrolled ? 'blur(10px)' : 'none',
          borderBottom: `1px solid ${isScrolled ? paletteTokens.border : 'transparent'}`,
          transition: 'background-color 200ms ease, border-color 200ms ease',
        }}
      >
        <Container maxWidth="lg">
          <Toolbar
            disableGutters
            sx={{
              minHeight: { xs: 68, md: 76 },
              justifyContent: 'space-between',
              gap: 2,
            }}
          >
            <Link
              href="#home"
              onClick={(e) => {
                e.preventDefault()
                scrollToSection('home')
              }}
              underline="none"
              sx={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 1.25,
                color: paletteTokens.darkText,
              }}
            >
              <Box
                component="span"
                aria-hidden="true"
                sx={{
                  width: 8,
                  height: 8,
                  borderRadius: '2px',
                  backgroundColor: paletteTokens.primaryBlue,
                  display: 'inline-block',
                }}
              />
              <Typography
                component="span"
                sx={{
                  fontWeight: 700,
                  fontSize: '0.95rem',
                  letterSpacing: '0.08em',
                  color: paletteTokens.darkText,
                }}
              >
                {developerProfile.brandName}
              </Typography>
            </Link>

            <Stack
              direction="row"
              spacing={0.5}
              sx={{
                display: { xs: 'none', md: 'flex' },
                alignItems: 'center',
              }}
            >
              {navigationItems.map((item) => {
                const isActive = activeSection === item.id
                return (
                  <Button
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault()
                      scrollToSection(item.id)
                    }}
                    aria-current={isActive ? 'page' : undefined}
                    sx={{
                      px: 1.5,
                      py: 0.75,
                      minWidth: 'auto',
                      fontSize: '0.9rem',
                      fontWeight: isActive ? 600 : 500,
                      color: isActive ? paletteTokens.primaryBlue : paletteTokens.mutedText,
                      position: 'relative',
                      borderRadius: 1,
                      '&:hover': {
                        backgroundColor: paletteTokens.primaryBlueTint,
                        color: paletteTokens.primaryBlue,
                      },
                      '&::after': {
                        content: '""',
                        position: 'absolute',
                        left: 12,
                        right: 12,
                        bottom: 4,
                        height: 2,
                        borderRadius: 1,
                        backgroundColor: paletteTokens.primaryBlue,
                        transform: isActive ? 'scaleX(1)' : 'scaleX(0)',
                        transition: 'transform 180ms ease',
                      },
                    }}
                  >
                    {item.label}
                  </Button>
                )
              })}

              <Button
                component="a"
                href={developerProfile.resumePath}
                download="Kavitha_Rani_Mulaparthi_Resume.pdf"
                variant="contained"
                color="primary"
                size="small"
                startIcon={<DownloadOutlinedIcon fontSize="small" />}
                sx={{ ml: 1.5, px: 2, py: 0.9, fontSize: '0.875rem' }}
              >
                Download Resume
              </Button>
            </Stack>

            <IconButton
              aria-label="Open navigation menu"
              onClick={() => setMobileOpen(true)}
              sx={{
                display: { xs: 'inline-flex', md: 'none' },
                color: paletteTokens.darkText,
                border: `1px solid ${paletteTokens.border}`,
                borderRadius: 1.5,
              }}
            >
              <MenuIcon />
            </IconButton>
          </Toolbar>
        </Container>
      </AppBar>

      <Drawer
        anchor="right"
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        PaperProps={{
          sx: {
            width: 280,
            backgroundColor: paletteTokens.cardBackground,
            borderLeft: `1px solid ${paletteTokens.border}`,
            p: 2,
          },
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
          <Typography
            sx={{
              fontWeight: 700,
              fontSize: '0.875rem',
              letterSpacing: '0.08em',
              color: paletteTokens.darkText,
            }}
          >
            {developerProfile.brandName}
          </Typography>
          <IconButton aria-label="Close navigation menu" onClick={() => setMobileOpen(false)}>
            <CloseIcon fontSize="small" />
          </IconButton>
        </Box>

        <List disablePadding>
          {navigationItems.map((item) => {
            const isActive = activeSection === item.id
            return (
              <ListItem key={item.id} disablePadding sx={{ mb: 0.5 }}>
                <ListItemButton
                  component="a"
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault()
                    scrollToSection(item.id)
                  }}
                  sx={{
                    borderRadius: 1.5,
                    backgroundColor: isActive ? paletteTokens.primaryBlueTint : 'transparent',
                    color: isActive ? paletteTokens.primaryBlue : paletteTokens.darkText,
                  }}
                >
                  <ListItemText
                    primary={item.label}
                    primaryTypographyProps={{
                      fontWeight: isActive ? 600 : 500,
                      fontSize: '0.95rem',
                    }}
                  />
                </ListItemButton>
              </ListItem>
            )
          })}
        </List>

        <Box sx={{ mt: 3, pt: 2, borderTop: `1px solid ${paletteTokens.border}` }}>
          <Button
            component="a"
            href={developerProfile.resumePath}
            download="Kavitha_Rani_Mulaparthi_Resume.pdf"
            variant="contained"
            color="primary"
            fullWidth
            startIcon={<DownloadOutlinedIcon fontSize="small" />}
          >
            Download Resume
          </Button>
        </Box>
      </Drawer>
    </>
  )
}

export default Navbar
