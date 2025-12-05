'use client';
import React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import DeleteIcon from '@mui/icons-material/Delete';
import { useCart } from '../../context/CartContext';
import { formatCurrency } from '../../components/Utils/PriceUtils';
import Link from 'next/link';

export default function CartPage() {
  const { cart, removeFromCart, totalPrice, clearCart } = useCart();

  return (
    <Box>
      <Typography variant="h2" sx={{ mb: 2 }}>Giỏ hàng</Typography>
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        {cart.length === 0 ? <Typography>Giỏ hàng trống</Typography> : cart.map(item => (
          <Box key={item.id} sx={{ display: 'flex', gap: 2, alignItems: 'center', background: '#fff', p: 2, borderRadius: 2 }}>
            <Box component="img" src={item.thumbnail} alt={item.title} sx={{ width: 120, height: 70, objectFit: 'cover', borderRadius: 1 }} />
            <Box sx={{ flex: 1 }}>
              <Typography>{item.title}</Typography>
              <Typography variant="caption" sx={{ color: 'text.secondary' }}>{item.level}</Typography>
            </Box>
            <Typography>{formatCurrency(item.price)}</Typography>
            <IconButton onClick={() => removeFromCart(item.id)}><DeleteIcon /></IconButton>
          </Box>
        ))}
      </Box>

      <Box sx={{ mt: 3, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Typography variant="h3">Tổng cộng: {formatCurrency(totalPrice)}</Typography>
        <Box sx={{ display: 'flex', gap: 2 }}>
          <Button variant="outlined" onClick={() => clearCart()}>Clear</Button>
          <Link href="/checkout"><Button variant="contained" disabled={cart.length === 0}>Checkout</Button></Link>
        </Box>
      </Box>
    </Box>
  );
}
