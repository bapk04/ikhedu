'use client';
import React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import CourseList from '../../components/Course/CourseList';
import courses from '../../data/courses';

export default function CoursesPage() {
  return (
    <Box>
      <Typography variant="h2" sx={{ mb: 2 }}>Tất cả khóa học</Typography>
      <CourseList courses={courses} />
    </Box>
  );
}
