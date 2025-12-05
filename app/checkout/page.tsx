'use client';
import React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { useRouter } from 'next/navigation';
import { formatCurrency } from '../../components/Utils/PriceUtils';
import Alert from '@mui/material/Alert';

export default function CheckoutPage() {
  const { cart, totalPrice, clearCart } = useCart();
  const { user, updateUser } = useAuth();
  const router = useRouter();
  const [msg, setMsg] = React.useState<string | null>(null);

  const handlePay = () => {
    if (cart.length === 0) return;
    if (!user) {
      setMsg('Vui lòng đăng nhập để hoàn tất thanh toán');
      return;
    }
    const purchasedIds = cart.map(c => c.id);
    const updatedPurchased = [...(user.purchasedCourses || []), ...purchasedIds];
    try {
      const usersRaw = localStorage.getItem('users');
      const users = usersRaw ? JSON.parse(usersRaw) : [];
      const idx = users.findIndex((u: any) => u.email === user.email);
      if (idx >= 0) {
        users[idx].purchasedCourses = updatedPurchased;
        localStorage.setItem('users', JSON.stringify(users));
      }
    } catch { }
    updateUser({ purchasedCourses: updatedPurchased });
    clearCart();
    router.push('/profile');
  };

  return (
    <Box>
      <Typography variant="h2" sx={{ mb: 2 }}>Checkout</Typography>
      {msg && <Alert severity="warning" sx={{ mb: 2 }}>{msg}</Alert>}
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        {cart.map(c => (
          <Box key={c.id} sx={{ background: '#fff', p: 2, borderRadius: 2, display: 'flex', justifyContent: 'space-between' }}>
            <Typography>{c.title}</Typography>
            <Typography>{formatCurrency(c.price)}</Typography>
          </Box>
        ))}
      </Box>

      <Box sx={{ mt: 3, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Typography variant="h3">Tổng: {formatCurrency(totalPrice)}</Typography>
        <Button variant="contained" onClick={handlePay} disabled={cart.length === 0}>Thanh toán</Button>
      </Box>
    </Box>
  );
}
