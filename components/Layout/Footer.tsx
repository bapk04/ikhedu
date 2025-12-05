import React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Link from 'next/link';

export default function Footer() {
  return (
    <Box component="footer" sx={{ py: 3, px: 4, background: '#fff', borderTop: '1px solid #eee' }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 2, flexWrap: 'wrap' }}>
        <Typography variant="body2">© {new Date().getFullYear()} CourseOnline. All rights reserved.</Typography>
        <Box sx={{ display: 'flex', gap: 2 }}>
          <Link href="/terms"><Typography variant="body2">Terms</Typography></Link>
          <Link href="/privacy"><Typography variant="body2">Privacy</Typography></Link>
          <Link href="/contact"><Typography variant="body2">Contact</Typography></Link>
        </Box>
      </Box>
    </Box>
  );
}
