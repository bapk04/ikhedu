import './globals.css';
import React from 'react';
import ThemeRegistry from '../theme/ThemeRegistry';
import Box from '@mui/material/Box';
import Navbar from '../components/Layout/Navbar';
import Footer from '../components/Layout/Footer';
import { AuthProvider } from '../context/AuthContext';
import { CartProvider } from '../context/CartContext';

export const metadata = {
  title: 'CourseOnline',
  description: 'Online courses platform'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body>
        <ThemeRegistry>
          <AuthProvider>
            <CartProvider>
              <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
                <Navbar />
                <Box component="main" sx={{ flex: 1, pt: '80px', px: { xs: 2, md: 4 }, pb: 4 }}>
                  {children}
                </Box>
                <Footer />
              </Box>
            </CartProvider>
          </AuthProvider>
        </ThemeRegistry>
      </body>
    </html>
  );
}
