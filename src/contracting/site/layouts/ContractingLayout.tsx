import { Suspense, useMemo } from 'react'
import { Box, Typography, ThemeProvider, createTheme, useTheme } from '@mui/material'
import { Outlet } from 'react-router-dom'
import '../assets/fonts/fbs/fonts.css'

import ContractingNavbar from '../components/navigation/ContractingNavbar'

import { useLanguage } from '../i18n/useLanguage'
import { useTranslation } from '../i18n/useTranslation'
import ContractingFooter from '../components/navigation/ContractingFooter'

function ContractingLayout() {
  const t = useTranslation()
  const {
    direction,
    language,
  } = useLanguage()
  const baseTheme = useTheme()
  const fontFamily = language === 'ar'
    ? '"PP Neue Montreal Arabic", system-ui, sans-serif'
    : '"PP Telegraf", system-ui, sans-serif'
  // Scope the FBS fonts to build pages, including dialogs rendered in portals.
  // Preserve the existing RTL field rules and each typography variant's weight.
  const brandTheme = useMemo(() => createTheme(baseTheme, {
    typography: {
      fontFamily,
      ...Object.fromEntries(
        ['h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'body1', 'body2', 'subtitle1', 'subtitle2', 'button', 'caption', 'overline']
          .map(variant => [variant, { fontFamily }]),
      ),
    },
    components: {
      MuiButton: { styleOverrides: { root: { borderRadius: '6px', fontWeight: 400 } } },
    },
  }), [baseTheme, fontFamily])
  return (
    <ThemeProvider theme={brandTheme}>
    <Box
    data-contracting-site
    dir={direction}
    lang={language}
      sx={{
        minHeight: '100vh',
        bgcolor: '#EEF4F6',
        fontFamily,
        '& header': { fontFamily: '"PP Neue Montreal Arabic", system-ui, sans-serif' },
        '& header .MuiButton-root': { fontFamily: 'inherit' },
        '& h1': { fontWeight: 400 },
        color: '#082F4D',
      }}
    >
      <ContractingNavbar />

      <Suspense
        fallback={
          <Box
            component="main"
            aria-busy="true"
            sx={{
              minHeight: '100vh',
              display: 'grid',
              placeItems: 'center',
              p: 3,
              bgcolor: '#FFFFFF',
              color: '#082F4D',
            }}
          >
            <Typography role="status">{t.loadingPage}</Typography>
          </Box>
        }
      >
        <Outlet />
      </Suspense>

      <ContractingFooter />
    </Box>
    </ThemeProvider>
  )
}

export default ContractingLayout
