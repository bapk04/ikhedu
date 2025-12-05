'use client';
import React from 'react';
import { useParams, useRouter } from 'next/navigation';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import courses from '../../../data/courses';
import { useCart } from '../../../context/CartContext';
import { formatCurrency } from '../../../components/Utils/PriceUtils';

export default function CourseDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = params?.id as string;
  const course = courses.find(c => c.id === id);
  const { addToCart } = useCart();

  if (!course) {
    return <Box><Typography>Khóa học không tìm thấy</Typography></Box>;
  }

  return (
    <Box sx={{ display: 'flex', gap: 4, flexDirection: { xs: 'column', md: 'row' } }}>
      <Box sx={{ flex: 1 }}>
        <Box component="img" src={course.thumbnail} alt={course.title} sx={{ width: '100%', height: { xs: 220, md: 420 }, objectFit: 'cover', borderRadius: 2 }} />
      </Box>
      <Box sx={{ flex: 1, background: '#fff', p: 2, borderRadius: 2 }}>
        <Typography variant="h1">{course.title}</Typography>
        <Typography variant="subtitle1" sx={{ color: 'text.secondary', mt: 1 }}>{course.level} • {course.tags.join(', ')}</Typography>
        <Typography variant="h2" sx={{ mt: 2 }}>{formatCurrency(course.price)}</Typography>
        <Typography sx={{ mt: 2 }}>{course.description}</Typography>

        <Box sx={{ display: 'flex', gap: 2, mt: 3 }}>
          <Button variant="outlined" onClick={() => { addToCart(course); }}>Add to cart</Button>
          <Button variant="contained" onClick={() => { addToCart(course); router.push('/checkout'); }}>Buy now</Button>
        </Box>
      </Box>
    </Box>
  );
}
