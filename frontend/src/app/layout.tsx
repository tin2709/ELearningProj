// Path: frontend/src/app/layout.tsx
'use client'; // <-- GIỮ LẠI 'use client'

import './globals.css';
import type { Metadata } from 'next'; // Cần import type Metadata nhưng không export biến metadata từ đây

// --- Các Imports cho MUI ---
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import theme from './theme';
import { AppRouterCacheProvider } from '@mui/material-nextjs/v13-appRouter';

import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Link from 'next/link';
import Container from '@mui/material/Container';
import Box from '@mui/material/Box';
// --- END MUI Imports ---


// --- LOẠI BỎ metadata EXPORT TỪ ĐÂY ---
// export const metadata: Metadata = {
//   title: 'Học Tiếng Anh - Next.js & C#',
//   description: 'Ứng dụng học từ vựng tiếng Anh với Next.js và ASP.NET Core API',
// };
// --- END LOẠI BỎ ---


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {/* AppRouterCacheProvider là cần thiết cho MUI với Next.js App Router */}
        <AppRouterCacheProvider>
          {/* ThemeProvider áp dụng theme Duolingo đã cấu hình */}
          <ThemeProvider theme={theme}>
            <CssBaseline /> {/* CssBaseline reset CSS mặc định của trình duyệt */}

            {/* Header / AppBar */}
            <AppBar position="static" color="primary" enableColorOnDark>
              <Toolbar>
                <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
                  <Link href="/" style={{ textDecoration: 'none', color: 'inherit' }}>
                    Học Tiếng Anh
                  </Link>
                </Typography>
                <Button color="inherit" component={Link} href="/" sx={{py: 1.2}}>
                  Bộ Từ Vựng
                </Button>
                {/* Thêm các link khác nếu cần */}
              </Toolbar>
            </AppBar>

            {/* Nội dung chính của ứng dụng */}
            <Container component="main" sx={{ mt: 4, mb: 4, minHeight: 'calc(100vh - 160px)' }}>
              {children} {/* Đây là nơi nội dung của các trang con (page.tsx, v.v.) sẽ được render */}
            </Container>

            {/* Footer */}
            <Box component="footer" sx={{ py: 3, px: 2, mt: 'auto', backgroundColor: (theme) => theme.palette.grey[200], textAlign: 'center' }}>
              <Typography variant="body2" color="text.secondary">
                {'© '}
                {new Date().getFullYear()}
                {' - Học Tiếng Anh'}
              </Typography>
            </Box>

          </ThemeProvider>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}