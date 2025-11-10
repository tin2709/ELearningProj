// Path: frontend/src/app/theme.ts
'use client'; // <-- Đánh dấu là client component vì nó sẽ được dùng trong ThemeProvider

import { createTheme } from '@mui/material/styles'; // Hàm để tạo theme
import { red } from '@mui/material/colors'; // Để sử dụng màu đỏ cho lỗi

// Tạo theme tùy chỉnh cho ứng dụng, lấy cảm hứng từ Duolingo
const theme = createTheme({
  // Bảng màu (palette)
  palette: {
    primary: {
      main: '#58cc02', // Màu xanh lá cây của Duolingo
      light: '#72e81c', // Phiên bản sáng hơn
      dark: '#4baf02', // Phiên bản tối hơn
      contrastText: '#fff', // Màu chữ trên nền primary
    },
    secondary: {
      main: '#1899e6', // Màu xanh dương của Duolingo
      light: '#36b1ff',
      dark: '#1479bb',
      contrastText: '#fff',
    },
    error: {
      main: red.A400, // Màu đỏ của MUI cho thông báo lỗi
    },
    warning: {
      main: '#ff9600', // Màu cam của Duolingo cho cảnh báo
      light: '#ffb23d',
      dark: '#cc7a00',
    },
    info: {
      main: '#a6a6a6', // Màu xám nhẹ cho thông tin
      light: '#c2c2c2',
      dark: '#8c8c8c',
    },
    success: {
      main: '#58cc02', // Dùng lại màu primary cho success (hoặc có thể tùy chỉnh)
      light: '#72e81c',
      dark: '#4baf02',
    },
    background: {
      default: '#f7f9fa', // Màu nền mặc định cho body
      paper: '#ffffff', // Màu nền cho các component như Card, Paper
    },
    text: {
      primary: '#333333', // Màu chữ chính
      secondary: '#555555', // Màu chữ phụ
    },
    grey: { // Bảng màu xám của Duolingo
        50: '#f7f9fa',
        100: '#e5e5e5',
        200: '#c2c2c2',
        300: '#a6a6a6',
        400: '#8c8c8c',
        500: '#757575',
    }
  },

  // Typography (kiểu chữ)
  typography: {
    fontFamily: ['"Helvetica Neue"', 'Helvetica', 'Arial', 'sans-serif'].join(','), // Font chữ phổ biến
    h1: { fontSize: '2.8rem', fontWeight: 700, color: '#333', lineHeight: 1.2 },
    h2: { fontSize: '2.2rem', fontWeight: 600, color: '#333', lineHeight: 1.3 },
    h3: { fontSize: '1.8rem', fontWeight: 600, color: '#333', lineHeight: 1.4 },
    h4: { fontSize: '1.5rem', fontWeight: 600, color: '#333', lineHeight: 1.5 },
    h5: { fontSize: '1.25rem', fontWeight: 500, color: '#333' },
    h6: { fontSize: '1rem', fontWeight: 500, color: '#333' },
    body1: { fontSize: '1rem', color: '#555' },
    body2: { fontSize: '0.875rem', color: '#777' },
    button: { textTransform: 'none', fontWeight: 700, fontSize: '1rem' }, // Chữ thường cho nút, in đậm
  },

  // Tùy chỉnh các component cụ thể
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: '12px', // Bo tròn góc nút
          padding: '10px 20px',
          transition: 'all 0.2s ease-in-out', // Hiệu ứng chuyển động
          boxShadow: '0 3px 6px rgba(0,0,0,0.1)', // Thêm bóng nhẹ
        },
        containedPrimary: {
          // Màu chính cho các nút "chính"
          '&:hover': {
            transform: 'translateY(-2px)', // Hiệu ứng nhấc lên khi hover
            boxShadow: '0 6px 12px rgba(0,0,0,0.15)',
            backgroundColor: '#4baf02', // Màu đậm hơn khi hover
          },
          '&:active': {
            transform: 'translateY(0)', // Nhấn xuống khi click
            boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
          },
        },
        containedSecondary: {
          // Màu phụ cho các nút "phụ"
          '&:hover': {
            transform: 'translateY(-2px)',
            boxShadow: '0 6px 12px rgba(0,0,0,0.15)',
            backgroundColor: '#1479bb',
          },
          '&:active': {
            transform: 'translateY(0)',
            boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
          },
        },
        outlinedPrimary: {
            borderColor: '#58cc02',
            color: '#58cc02',
            '&:hover': {
                borderColor: '#4baf02',
                color: '#4baf02',
                backgroundColor: 'rgba(88, 204, 2, 0.04)', // Thêm nền mờ khi hover
            }
        },
        outlinedSecondary: {
            borderColor: '#1899e6',
            color: '#1899e6',
            '&:hover': {
                borderColor: '#1479bb',
                color: '#1479bb',
                backgroundColor: 'rgba(24, 153, 230, 0.04)',
            }
        }
      },
    },
    MuiIconButton: {
        styleOverrides: {
            root: {
                borderRadius: '8px',
                padding: '8px',
                '&:hover': {
                    backgroundColor: 'rgba(0,0,0,0.04)',
                },
            }
        }
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: '15px', // Bo tròn góc thẻ Card
          boxShadow: '0 5px 15px rgba(0,0,0,0.05)', // Bóng nhẹ cho thẻ
          border: '1px solid #e0e0e0', // Viền nhẹ
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: '8px', // Bo tròn góc TextField
            '& fieldset': {
                borderColor: '#e0e0e0', // Màu viền mặc định
            },
            '&:hover fieldset': {
                borderColor: '#a6a6a6', // Màu viền khi hover
            },
            '&.Mui-focused fieldset': {
                borderColor: '#1899e6', // Màu viền khi focus (Duolingo Blue)
            },
          },
          '& .MuiInputLabel-root': {
            color: '#757575', // Màu label mặc định
          },
          '& .MuiInputLabel-root.Mui-focused': {
            color: '#1899e6', // Màu label khi focus
          },
        },
      },
    },
    MuiAlert: {
        styleOverrides: {
            root: {
                borderRadius: '12px',
                fontWeight: 'bold',
            },
            icon: {
                fontSize: '24px',
            }
        }
    },
    MuiLinearProgress: {
        styleOverrides: {
            root: {
                height: 12,
                borderRadius: 6,
                backgroundColor: '#e5e5e5', // Màu nền thanh tiến độ
            },
            bar: {
                borderRadius: 6,
                backgroundColor: '#58cc02', // Màu thanh tiến độ (Duolingo Green)
            }
        }
    },
    MuiList: {
        styleOverrides: {
            root: {
                padding: 0,
            }
        }
    },
    MuiListItem: {
        styleOverrides: {
            root: {
                '&:not(:last-of-type)': {
                    borderBottom: '1px solid #e0e0e0',
                }
            }
        }
    }
  },
});

export default theme;