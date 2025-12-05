import React from 'react';
import Box from '@mui/material/Box';
import CourseCard from './CourseCard';
import { Course } from '../../types/course';

export default function CourseList({ courses }: { courses: Course[] }) {
  return (
    <Box sx={{
      display: 'grid',
      gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: '1fr 1fr 1fr' },
      gap: 2
    }}>
      {courses.map(c => (
        <CourseCard key={c.id} course={c} />
      ))}
    </Box>
  );
}
