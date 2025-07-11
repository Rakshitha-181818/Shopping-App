import React from 'react';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import { Rating } from '@mui/material';

function Detailsalsolikecards({name,image,rating,price,originalprice,discount}) {
  return (
    <Card sx={{ maxWidth:300, margin: 1 }}>
      <CardMedia
        component="img"
        alt="green iguana"
        height="250"
        image={image}
      />
      <CardContent sx={{ textAlign: 'start' }}>
        <Typography gutterBottom variant="h5" component="div">
          {name}
        </Typography>
        <div className="d-flex flex-row align-items-baseline">
          <Rating value={rating} precision={0.5} readOnly sx={{ color: '#FFD700' }} />
          <Typography variant="body2" sx={{ color: 'text.secondary', paddingTop: '20px' }}>
            {rating}/5
          </Typography>
        </div>
        <div className="d-flex flex-row align-items-baseline">
          <h2 className="me-2">${price}</h2>
          <Typography
            variant="h5"
            sx={{
              color: 'grey.500',
              textDecoration: 'line-through',
              fontWeight: 50,
            }}
          >
            {originalprice}
          </Typography>
          <h5 className="p-1 ms-2 off">-{discount}%</h5>
        </div>
      </CardContent>
      <CardActions sx={{ justifyContent: 'flex-start' }}>
        {/* Optional actions */}
      </CardActions>
    </Card>
  );
}

export default Detailsalsolikecards;
