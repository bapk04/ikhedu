import React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Rating from '@mui/material/Rating';
import Link from 'next/link';
import { Course } from '../../types/course';
import { formatCurrency } from '../Utils/PriceUtils';

export default function CourseCard({ course }: { course: Course }) {
  return (
    <Box sx={{
      borderRadius: 2,
      overflow: 'hidden',
      background: '#fff',
      boxShadow: '0 1px 6px rgba(0,0,0,0.06)',
      display: 'flex',
      flexDirection: 'column',
      height: '100%'
    }}>
      <Box component="img" src={course.thumbnail} alt={course.title} sx={{ width: '100%', height: 160, objectFit: 'cover' }} />
      <Box sx={{ p: 2, display: 'flex', flexDirection: 'column', gap: 1, flex: 1 }}>
        <Typography variant="h2" sx={{ fontSize: '1rem' }}>{course.title}</Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary', flex: 1 }}>{course.description.slice(0, 80)}...</Typography>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 1 }}>
          <Typography variant="subtitle1">{formatCurrency(course.price)}</Typography>
          <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
            <Rating value={course.rating ?? 4} size="small" readOnly />
          </Box>
        </Box>
        <Box sx={{ mt: 1, display: 'flex', gap: 1 }}>
          <Link href={`/courses/${course.id}`}><Button size="small" variant="outlined">View</Button></Link>
          <Link href={`/courses/${course.id}`}><Button size="small" variant="contained">Buy</Button></Link>
        </Box>
      </Box>
    </Box>
  );
}
