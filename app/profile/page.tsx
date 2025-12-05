'use client';
import React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Avatar from '@mui/material/Avatar';
import Button from '@mui/material/Button';
import { useAuth } from '../../context/AuthContext';
import courses from '../../data/courses';
import { formatCurrency } from '../../components/Utils/PriceUtils';
import ProtectedRoute from '../../components/Common/ProtectedRoute';

export default function ProfilePage() {
  return (
    <ProtectedRoute>
      <ProfileContent />
    </ProtectedRoute>
  );
}

function ProfileContent() {
  const { user, logout } = useAuth();
  const purchased = (user?.purchasedCourses || []).map(id => courses.find(c => c.id === id)).filter(Boolean) as any[];

  return (
    <Box>
      <Box sx={{ display: 'flex', gap: 3, alignItems: 'center', background: '#fff', p: 2, borderRadius: 2 }}>
        <Avatar sx={{ width: 80, height: 80 }}>{user?.name?.charAt(0).toUpperCase()}</Avatar>
        <Box>
          <Typography variant="h2">{user?.name}</Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>{user?.email}</Typography>
        </Box>
        <Box sx={{ flex: 1 }} />
        <Button variant="outlined" color="error" onClick={() => logout()}>Logout</Button>
      </Box>

      <Box sx={{ mt: 3 }}>
        <Typography variant="h3">Khóa học đã mua</Typography>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 2 }}>
          {purchased.length === 0 ? <Typography>Chưa mua khóa học nào</Typography> : purchased.map((p) => (
            <Box key={p.id} sx={{ display: 'flex', gap: 2, alignItems: 'center', background: '#fff', p: 2, borderRadius: 2 }}>
              <Box component="img" src={p.thumbnail} alt={p.title} sx={{ width: 120, height: 70, objectFit: 'cover' }} />
              <Box sx={{ flex: 1 }}>
                <Typography>{p.title}</Typography>
                <Typography variant="caption" sx={{ color: 'text.secondary' }}>{p.level}</Typography>
              </Box>
              <Typography>{formatCurrency(p.price)}</Typography>
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
}
