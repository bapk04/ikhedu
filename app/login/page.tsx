'use client';
import React, { useState } from 'react';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Checkbox from '@mui/material/Checkbox';
import FormControlLabel from '@mui/material/FormControlLabel';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Link from 'next/link';
import { useAuth } from '../../context/AuthContext';
import { validateEmail } from '../../utils/validateEmail';
import Alert from '@mui/material/Alert';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const { login } = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = async () => {
    setError(null);
    if (!validateEmail(email)) return setError('Email không hợp lệ');
    if (password.length < 6) return setError('Mật khẩu tối thiểu 6 ký tự');
    const res = await login(email, password, remember);
    if (!res.ok) {
      setError(res.message || 'Đăng nhập thất bại');
    } else {
      router.push('/');
    }
  };

  return (
    <Box sx={{ maxWidth: 480, mx: 'auto', background: '#fff', p: 3, borderRadius: 2 }}>
      <Typography variant="h2" sx={{ mb: 2 }}>Đăng nhập</Typography>
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      <TextField label="Email" fullWidth sx={{ mb: 2 }} value={email} onChange={(e) => setEmail(e.target.value)} />
      <TextField label="Password" type="password" fullWidth sx={{ mb: 1 }} value={password} onChange={(e) => setPassword(e.target.value)} />
      <FormControlLabel control={<Checkbox checked={false} />} label="Remember me" />
      <Box sx={{ display: 'flex', gap: 2, mt: 2 }}>
        <Button variant="contained" onClick={handleLogin}>Login</Button>
        <Link href="/signup"><Button variant="outlined">Sign up</Button></Link>
      </Box>
      <Box sx={{ mt: 2 }}>
        <Link href="/forgot-password">Forgot password?</Link>
      </Box>
    </Box>
  );
}
