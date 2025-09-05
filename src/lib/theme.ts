import { createTheme } from '@mui/material/styles';

export const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: { 
      main: '#9fc82c',
      light: '#b5d955',
      dark: '#7ba020',
      contrastText: '#000000'
    },
    secondary: { 
      main: '#9fc82c',
      light: '#b5d955',
      dark: '#7ba020'
    },
    background: { 
      default: '#000000', 
      paper: '#1a1a1e' 
    },
    text: {
      primary: '#ffffff',
      secondary: 'rgba(255, 255, 255, 0.7)'
    },
  },
  shape: { borderRadius: 16 },
  typography: {
    fontFamily: 'Inter, system-ui, -apple-system, Segoe UI, Roboto, Helvetica Neue, Arial, Noto Sans, Apple Color Emoji, Segoe UI Emoji',
  },
  components: {
    MuiCard: { 
      styleOverrides: { 
        root: { 
          borderRadius: 16,
          boxShadow: '0 2px 8px rgba(0,0,0,0.3)',
          backgroundColor: '#1a1a1e',
          border: '1px solid rgba(159, 200, 44, 0.1)',
        } 
      } 
    },
    MuiButton: { 
      styleOverrides: { 
        root: { 
          textTransform: 'none', 
          borderRadius: 16,
          fontWeight: 600,
        },
        contained: {
          backgroundColor: '#9fc82c',
          color: '#000000',
          '&:hover': {
            backgroundColor: '#7ba020',
          },
        },
      } 
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: 16,
            backgroundColor: 'rgba(255, 255, 255, 0.05)',
            color: '#ffffff',
            '& input': {
              color: '#ffffff',
            },
            '& input::placeholder': {
              color: 'rgba(255, 255, 255, 0.5)',
            },
            '& fieldset': {
              borderColor: 'rgba(255, 255, 255, 0.2)',
            },
            '&:hover fieldset': {
              borderColor: 'rgba(159, 200, 44, 0.5)',
            },
            '&.Mui-focused fieldset': {
              borderColor: '#9fc82c',
            },
          },
          '& .MuiInputLabel-root': {
            color: 'rgba(255, 255, 255, 0.7)',
          },
          '& .MuiInputLabel-root.Mui-focused': {
            color: '#9fc82c',
          },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          backgroundColor: 'rgba(159, 200, 44, 0.1)',
          color: '#9fc82c',
          border: '1px solid rgba(159, 200, 44, 0.3)',
        },
        colorPrimary: {
          backgroundColor: '#9fc82c',
          color: '#000000',
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundColor: '#1a1a1e',
          border: '1px solid rgba(159, 200, 44, 0.1)',
        },
      },
    },
    MuiSelect: {
      styleOverrides: {
        root: {
          color: '#ffffff',
          '& .MuiOutlinedInput-notchedOutline': {
            borderColor: 'rgba(255, 255, 255, 0.2)',
          },
          '&:hover .MuiOutlinedInput-notchedOutline': {
            borderColor: 'rgba(159, 200, 44, 0.5)',
          },
          '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
            borderColor: '#9fc82c',
          },
        },
      },
    },
    MuiInputLabel: {
      styleOverrides: {
        root: {
          color: 'rgba(255, 255, 255, 0.7)',
          '&.Mui-focused': {
            color: '#9fc82c',
          },
        },
      },
    },
    MuiMenuItem: {
      styleOverrides: {
        root: {
          color: '#ffffff',
          backgroundColor: '#1a1a1e',
          '&:hover': {
            backgroundColor: 'rgba(159, 200, 44, 0.1)',
          },
          '&.Mui-selected': {
            backgroundColor: 'rgba(159, 200, 44, 0.2)',
            '&:hover': {
              backgroundColor: 'rgba(159, 200, 44, 0.3)',
            },
          },
        },
      },
    },
    MuiFormControlLabel: {
      styleOverrides: {
        label: {
          color: '#ffffff',
        },
      },
    },
    MuiSwitch: {
      styleOverrides: {
        switchBase: {
          color: 'rgba(255, 255, 255, 0.5)',
          '&.Mui-checked': {
            color: '#9fc82c',
          },
          '&.Mui-checked + .MuiSwitch-track': {
            backgroundColor: '#9fc82c',
          },
        },
        track: {
          backgroundColor: 'rgba(255, 255, 255, 0.2)',
        },
      },
    },
    MuiAutocomplete: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            backgroundColor: 'rgba(255, 255, 255, 0.05)',
            '& input': {
              color: '#ffffff',
            },
          },
        },
        paper: {
          backgroundColor: '#1a1a1e',
          border: '1px solid rgba(159, 200, 44, 0.2)',
        },
        option: {
          color: '#ffffff',
          '&:hover': {
            backgroundColor: 'rgba(159, 200, 44, 0.1)',
          },
          '&[aria-selected="true"]': {
            backgroundColor: 'rgba(159, 200, 44, 0.2)',
          },
        },
      },
    },
    MuiIconButton: {
      styleOverrides: {
        root: {
          color: 'rgba(255, 255, 255, 0.7)',
          '&:hover': {
            color: '#ffffff',
          },
        },
      },
    },
    MuiTabs: {
      styleOverrides: {
        root: {
          '& .MuiTabs-indicator': {
            backgroundColor: '#9fc82c',
          },
        },
      },
    },
    MuiTab: {
      styleOverrides: {
        root: {
          color: 'rgba(255, 255, 255, 0.7)',
          '&.Mui-selected': {
            color: '#9fc82c',
          },
          '&:hover': {
            color: '#ffffff',
          },
        },
      },
    },
    MuiTypography: {
      styleOverrides: {
        root: {
          color: '#ffffff',
        },
        h1: {
          color: '#ffffff',
        },
        h2: {
          color: '#ffffff',
        },
        h3: {
          color: '#ffffff',
        },
        h4: {
          color: '#ffffff',
        },
        h5: {
          color: '#ffffff',
        },
        h6: {
          color: '#ffffff',
        },
        body1: {
          color: '#ffffff',
        },
        body2: {
          color: 'rgba(255, 255, 255, 0.8)',
        },
        caption: {
          color: 'rgba(255, 255, 255, 0.6)',
        },
      },
    },
    MuiLink: {
      styleOverrides: {
        root: {
          color: '#9fc82c',
          '&:hover': {
            color: '#b5d955',
          },
        },
      },
    },
    MuiPagination: {
      styleOverrides: {
        root: {
          '& .MuiPaginationItem-root': {
            color: '#ffffff',
            borderColor: 'rgba(255, 255, 255, 0.2)',
            '&:hover': {
              backgroundColor: 'rgba(159, 200, 44, 0.1)',
              borderColor: '#9fc82c',
            },
            '&.Mui-selected': {
              backgroundColor: '#9fc82c',
              color: '#000000',
              '&:hover': {
                backgroundColor: '#7ba020',
              },
            },
          },
        },
      },
    },
    MuiAlert: {
      styleOverrides: {
        root: {
          backgroundColor: '#1a1a1e',
          color: '#ffffff',
          border: '1px solid rgba(159, 200, 44, 0.2)',
        },
        standardError: {
          backgroundColor: 'rgba(244, 67, 54, 0.1)',
          color: '#ffffff',
          border: '1px solid rgba(244, 67, 54, 0.3)',
        },
      },
    },
    MuiSkeleton: {
      styleOverrides: {
        root: {
          backgroundColor: 'rgba(255, 255, 255, 0.1)',
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: '#000000',
          borderBottom: '1px solid rgba(159, 200, 44, 0.2)',
        },
      },
    },
    MuiPopover: {
      styleOverrides: {
        paper: {
          backgroundColor: '#1a1a1e',
          border: '1px solid rgba(159, 200, 44, 0.2)',
        },
      },
    },
    MuiMenu: {
      styleOverrides: {
        paper: {
          backgroundColor: '#1a1a1e',
          border: '1px solid rgba(159, 200, 44, 0.2)',
        },
      },
    },
  },
});

