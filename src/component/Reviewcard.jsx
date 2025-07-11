import React from 'react';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import { Box, IconButton, Rating } from '@mui/material';
import MoreHorizIcon from '@mui/icons-material/MoreHoriz';

function Reviewcard({rating,name,discription,date}) {
  
  return (
    
    <Card sx={{ maxWidth: 500, margin: 1 }}>
      <CardContent sx={{ textAlign: 'start' }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
          <Rating value={rating} precision={0.5} readOnly sx={{ color: '#FFD700' }} />
          <IconButton size="small">
            <MoreHorizIcon />
          </IconButton>
        </Box>
        <Typography gutterBottom variant="h5" component="div">
          {name}
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          {discription}
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary', paddingTop: '20px' }}>
          {date}
        </Typography>
      </CardContent>
    </Card>
  );
}

export default Reviewcard;

