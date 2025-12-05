'use client';
import React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import ProtectedRoute from '../../components/Common/ProtectedRoute';
import { useAuth } from '../../context/AuthContext';
import courses from '../../data/courses';
import { formatCurrency } from '../../components/Utils/PriceUtils';

export default function MyCoursesPage() {
  return (
    <ProtectedRoute>
      <MyCoursesContent />
    </ProtectedRoute>
  );
}

function MyCoursesContent() {
  const { user } = useAuth();
  const purchased = (user?.purchasedCourses || []).map(id => courses.find(c => c.id === id)).filter(Boolean) as any[];

  return (
    <Box>
      <Typography variant="h2" sx={{ mb: 2 }}>Khóa học của tôi</Typography>
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        {purchased.length === 0 ? <Typography>Bạn chưa có khóa học nào</Typography> : purchased.map(p => (
          <Box key={p.id} sx={{ background: '#fff', p: 2, borderRadius: 2, display: 'flex', justifyContent: 'space-between' }}>
            <Typography>{p.title}</Typography>
            <Typography>{formatCurrency(p.price)}</Typography>
          </Box>
        ))}
      </Box>
    </Box>
  );
}
