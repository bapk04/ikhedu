'use client';
import React, { useState } from 'react';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import { useAuth } from '../../context/AuthContext';
import { validateEmail } from '../../utils/validateEmail';
import Alert from '@mui/material/Alert';
import { useRouter } from 'next/navigation';

export default function SignupPage() {
  const { signup } = useAuth();
  const router = useRouter();
  const [fullname, setFullname] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleSignup = async () => {
    setError(null);
    if (!fullname) return setError('Vui lòng nhập họ tên');
    if (!validateEmail(email)) return setError('Email không hợp lệ');
    if (password.length < 6) return setError('Mật khẩu tối thiểu 6 ký tự');
    if (password !== confirm) return setError('Mật khẩu xác nhận không khớp');
    const res = await signup(fullname, email, password);
    if (!res.ok) return setError(res.message || 'Đăng ký thất bại');
    router.push('/');
  };

  return (
    <Box sx={{ maxWidth: 560, mx: 'auto', background: '#fff', p: 3, borderRadius: 2 }}>
      <Typography variant="h2" sx={{ mb: 2 }}>Sign up</Typography>
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      <TextField label="Fullname" fullWidth sx={{ mb: 2 }} value={fullname} onChange={(e) => setFullname(e.target.value)} />
      <TextField label="Email" fullWidth sx={{ mb: 2 }} value={email} onChange={(e) => setEmail(e.target.value)} />
      <TextField label="Password" type="password" fullWidth sx={{ mb: 2 }} value={password} onChange={(e) => setPassword(e.target.value)} />
      <TextField label="Confirm password" type="password" fullWidth sx={{ mb: 2 }} value={confirm} onChange={(e) => setConfirm(e.target.value)} />
      <Button variant="contained" onClick={handleSignup}>Create account</Button>
    </Box>
  );
}
