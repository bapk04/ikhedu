'use client';
import React from 'react';
import Link from 'next/link';
import Box from '@mui/material/Box';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Avatar from '@mui/material/Avatar';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import Typography from '@mui/material/Typography';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import MenuIcon from '@mui/icons-material/Menu';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const { cart } = useCart();
  const [anchorEl, setAnchorEl] = React.useState<HTMLElement | null>(null);

  const openMenu = (e: React.MouseEvent<HTMLElement>) => setAnchorEl(e.currentTarget);
  const closeMenu = () => setAnchorEl(null);

  return (
    <AppBar position="fixed" elevation={2}>
      <Toolbar>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flex: 1 }}>
          <Link href="/" style={{ display: 'flex', alignItems: 'center' }}>
            <Box component="img" src="/next.svg" alt="logo" sx={{ width: 40, height: 40 }} />
            <Typography sx={{ ml: 1, fontWeight: 700 }}>CourseOnline</Typography>
          </Link>

          <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 2, ml: 4 }}>
            <Link href="/"><Button color="inherit">Home</Button></Link>
            <Link href="/courses"><Button color="inherit">Courses</Button></Link>
            <Link href="/cart"><Button color="inherit">Cart ({cart.length})</Button></Link>
            <Link href="/profile"><Button color="inherit">Profile</Button></Link>
          </Box>
        </Box>

        <Box>
          <Link href="/cart"><IconButton color="inherit" aria-label="cart">
            <ShoppingCartIcon />
          </IconButton></Link>

          {user ? (
            <>
              <IconButton onClick={openMenu} size="small" sx={{ ml: 1 }}>
                <Avatar>{user.name?.charAt(0).toUpperCase() ?? 'U'}</Avatar>
              </IconButton>
              <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={closeMenu}>
                <MenuItem onClick={closeMenu}><Link href="/profile">Profile</Link></MenuItem>
                <MenuItem onClick={() => { logout(); closeMenu(); }}>Logout</MenuItem>
              </Menu>
            </>
          ) : (
            <>
              <Link href="/login"><Button color="inherit">Login</Button></Link>
              <Link href="/signup"><Button color="secondary" variant="contained" sx={{ ml: 1 }}>Sign up</Button></Link>
            </>
          )}

          <IconButton sx={{ display: { md: 'none' } }} aria-label="menu"><MenuIcon /></IconButton>
        </Box>
      </Toolbar>
    </AppBar>
  );
}
