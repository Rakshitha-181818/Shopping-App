

import React, { useState } from 'react';
import {
    Box,
    Typography,
    Button,
    TextField,
    InputAdornment,
    Grid,
    Link,
    IconButton,
} from '@mui/material';
import { EmailOutlined, Instagram, Twitter, YouTube, Facebook } from '@mui/icons-material';
import paypal from '../assets/Paypal.png';
import visa from '../assets/Visa.png';
import mastercard from '../assets/Mastercard.png';
import gPay from '../assets/Pay.png';


const Footer = () => {
    const [email, setEmail] = useState('');
 
  const handleSubscribe = () => {
    if (email.trim() === '') {
      alert('Please enter a valid email address.');
    } else {
      alert(`Subscribed to SHOP.CO with ${email}`);
      setEmail('');
    }
  };


    return (
        <Box component="footer" sx={{ width: '100%', bgcolor: '#f5f5f5', position: 'relative', mt: { xs: '80px', md: '120px' } }}>
            {/* Floating Newsletter Banner */}
            <Box
                sx={{
                    width: '100%', maxWidth: '1240px',
                    minHeight: '100px',
                    bgcolor: '#000',
                    borderRadius: '20px',
                    display: 'flex',
                    flexDirection: { xs: 'column', md: 'row' },
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    px: { xs: 3, md: '64px' },
                    py: 3,
                    color: '#fff',
                    position: 'absolute',
                    top: '-50px',
                    left: 0,
                    right: 0,
                    margin: '0 auto',
                    transform: 'none',
                    zIndex: 2,
                    textAlign: { xs: 'center', md: 'left' },
                }}
            >
                <Typography
                    sx={{
                        fontFamily: 'Integral CF, sans-serif',
                        fontWeight: 700,
                        fontSize: { xs: '20px', sm: '24px', md: '32px', lg: '40px' },
                        lineHeight: '45px',
                        mb: { xs: 2, md: 0 },
                    }}
                >
                    STAY UP TO DATE <br /> ABOUT OUR LATEST OFFERS
                </Typography>

                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5, maxWidth: 400, width: '100%' }}>
                    <TextField
                        placeholder="Enter your email address"
                        variant="outlined"
                        value={email}
                        onChange={(e)=>setEmail(e.target.value)}
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start">
                                    <EmailOutlined sx={{ color: '#aaa', fontSize: 18 }} />
                                </InputAdornment>
                            ),
                            sx: {
                                borderRadius: '62px',
                                backgroundColor: '#fff',
                                height: '38px',
                                fontSize: '14px',
                            },
                        }}
                        fullWidth
                    />
                    <Button
                        variant="contained"
                        onClick={handleSubscribe}
                        sx={{
                
                            backgroundColor: '#fff',
                            color: '#000',
                            borderRadius: '62px',
                            fontWeight: 500,
                            fontSize: '14px',
                            textTransform: 'none',
                            py: 1,
                            minHeight: '34px',
                            '&:hover': {
                                backgroundColor: '#f0f0f0',
                            },
                        }}
                    >
                        Subscribe to Newsletter
                    </Button>
                </Box>
            </Box>

            {/* Footer Content */}
            <Box
                sx={{
                    width: '100%',
                    maxWidth: '1240px',
                    bgcolor: '#f5f5f5',
                    mx: 'auto',
                    pt: { xs: '220px', sm: '200px', md: '180px', lg: '180px' },
                    pb: '24px',
                    px: { xs: 2, sm: 3, md: 4, lg: '64px' },
                }}
            >
                <Grid container spacing={4} justifyContent="space-between">
                    <Grid item xs={12} sm={6} md={3}>
                        <Typography
                            sx={{
                                fontFamily: 'Integral CF, sans-serif',
                                fontWeight: 700,
                                fontSize: { xs: '24px', md: '33.45px' },
                                lineHeight: '100%',
                                mb: 2,
                            }}
                        >
                            SHOP.CO
                        </Typography>
                        <Typography sx={{ color: '#666', fontSize: '14px' }}>
                            We have clothes that suit your style and <br /> that you’re proud to wear. From <br /> women to men.
                        </Typography>
                        <Box sx={{ display: 'flex', gap: 1, mt: 1 }}>
                            <IconButton><Instagram sx={{ color: '#000' }} /></IconButton>
                            <IconButton><Twitter sx={{ color: '#000' }} /></IconButton>
                            <IconButton><YouTube sx={{ color: '#000' }} /></IconButton>
                            <IconButton><Facebook sx={{ color: '#000' }} /></IconButton>
                        </Box>
                    </Grid>

                    {[
                        { title: 'COMPANY', links: ['About', 'Features', 'Works', 'Career'] },
                        { title: 'HELP', links: ['Customer Support', 'Delivery Details', 'Terms & Conditions', 'Privacy Policy'] },
                        { title: 'FAQ', links: ['Account', 'Manage Deliveries', 'Orders', 'Payments'] },
                        { title: 'RESOURCES', links: ['Free eBooks', 'Development Tutorial', 'How to - Blog', 'YouTube Playlist'] },
                    ].map((section, index) => (
                        <Grid item xs={6} sm={3} md={2} key={index}>
                            <Typography fontWeight={600} mb={2} fontSize="16px">
                                {section.title}
                            </Typography>
                            {section.links.map((text, i) => (
                                <Link
                                    key={i}
                                    href="#"
                                    underline="none"
                                    display="block"
                                    color="text.secondary"
                                    sx={{ fontSize: '14px', mb: '8px' }}
                                >
                                    {text}
                                </Link>
                            ))}
                        </Grid>
                    ))}
                </Grid>

                <Box
                    sx={{
                        borderTop: '1px solid #ccc',
                        mx: 'auto',
                        mt: 8,
                        pt: 3,
                        pb: 3,
                        display: 'flex',
                        flexDirection: { xs: 'column', sm: 'row' },
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        flexWrap: 'wrap',
                        gap: 2,
                        textAlign: { xs: 'center', sm: 'left' },
                    }}
                >
                    <Typography variant="body2" color="text.secondary">
                        Shop.co © 2000–2023, All Rights Reserved
                    </Typography>

                    <Box sx={{ display: 'flex', gap: 2 }}>
                        {[gPay, visa, mastercard, paypal].map((src, index) => (
                            <Box
                                key={index}
                                component="img"
                                src={src}
                                alt="Payment Method"
                                sx={{
                                    height: 20,
                                    width: 40,
                                    bgcolor: '#fff',
                                    p: 1,
                                    borderRadius: 1,
                                    boxShadow: 1,
                                }}
                            />
                        ))}
                    </Box>
                </Box>
            </Box>
        </Box>
    );
};

export default Footer;

