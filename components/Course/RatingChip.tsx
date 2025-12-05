import React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

export default function RatingChip({ rating }: { rating: number }) {
  return (
    <Box sx={{ px: 1, py: 0.5, background: '#e8f0ff', borderRadius: 1 }}>
      <Typography variant="caption">{rating.toFixed(1)}</Typography>
    </Box>
  );
}
