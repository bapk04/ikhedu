'use client';
import React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import CourseList from '../components/Course/CourseList';
import courses from '../data/courses';
import Link from 'next/link';

export default function HomePage() {
  const featured = courses.slice(0, 6);
  return (
    <Box>
      <Box sx={{
        width: '100%',
        height: { xs: 180, md: 320 },
        borderRadius: 2,
        overflow: 'hidden',
        mb: 3
      }}>
        <Box component="img" src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1600&q=80" alt="banner" sx={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      </Box>

      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
        <Typography variant="h2">Khóa học nổi bật</Typography>
        <Link href="/courses"><Button variant="outlined">Xem tất cả khóa học</Button></Link>
      </Box>

      <CourseList courses={featured} />
    </Box>
  );
}
