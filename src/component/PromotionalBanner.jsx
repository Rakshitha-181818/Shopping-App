
import React from 'react';
import { Box, Typography, Button } from '@mui/material';

const PromotionalBanner = () => {
    return (
        <Box
            sx={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100%',
                height: '38px',
                backgroundColor: 'black',
                color: 'white',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                px: 2,
                zIndex: (theme) => theme.zIndex.appBar + 1,
                gap: 1, // add spacing between text and button
                flexWrap: 'nowrap',
                overflow: 'hidden',
                whiteSpace: 'nowrap',
            }}
        >
            <Typography
                variant="body2"
                sx={{
                    fontSize: '13px',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                }}
            >
                Sign up and get 20% off your first order.
            </Typography>
            <Button
                variant="text"
                sx={{
                    textDecoration: 'underline',
                    color: 'white',
                    minWidth: 'auto',
                    padding: 0,
                    fontSize: '13px',
                    textTransform: 'none',
                }}
            >
                Sign Up Now
            </Button>
        </Box>
    );
};

export default PromotionalBanner;
