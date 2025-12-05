'use client';
import React, { useState } from 'react';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Alert from '@mui/material/Alert';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState<string | null>(null);

  const handleSend = () => {
    const raw = localStorage.getItem('users');
    const users = raw ? JSON.parse(raw) : [];
    const found = users.find((u: any) => u.email === email);
    if (!found) {
      setMessage('Email không tồn tại trong hệ thống');
      return;
    }
    setMessage('Đã gửi link khôi phục mật khẩu (giả lập). Vui lòng kiểm tra email của bạn.');
  };

  return (
    <Box sx={{ maxWidth: 560, mx: 'auto', background: '#fff', p: 3, borderRadius: 2 }}>
      <Typography variant="h2" sx={{ mb: 2 }}>Quên mật khẩu</Typography>
      {message && <Alert severity="info" sx={{ mb: 2 }}>{message}</Alert>}
      <TextField label="Email" fullWidth sx={{ mb: 2 }} value={email} onChange={(e) => setEmail(e.target.value)} />
      <Button variant="contained" onClick={handleSend}>Send reset link</Button>
    </Box>
  );
}
