import React from "react";
import {
  Card,
  CardMedia,
  CardContent,
  Typography,
  Box,
  Rating,
} from "@mui/material";

const ProductCard = ({ product, imageFit = "cover", onClick }) => {
  const discountPercentage = product.oldPrice
    ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
    : null;

  return (
    <Card
        onClick={ onClick}
      sx={{
        width: "100%",
        maxWidth: { xs: 300, sm: 320, md: 345 },
        borderRadius: 2,
        boxShadow: 1,
        transition: "transform 0.3s, box-shadow 0.3s",
        "&:hover": {
          transform: "translateY(-5px)",
          boxShadow: 3,
        },
        display: "flex",
        flexDirection: "column",
        position: "relative",
        mx: "auto",
      }}
      // onClick={() => onClick(product)}
    >
      <Box
        sx={{
          width: "100%",
          backgroundColor: "#fff",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          aspectRatio: "3 / 4",
          overflow: "hidden",
        }}
      >
        <CardMedia
          component="img"
          image={product.image}
          alt={product.name}
          sx={{
            objectFit: imageFit, // 'cover' (default) or 'contain'
            maxHeight: "100%",
            maxWidth: "100%",
          }}
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = `https://placehold.co/300x400/CCCCCC/333333?text=${encodeURIComponent(
              product.name
            )}`;
          }}
        />
      </Box>

      <CardContent
        sx={{ flexGrow: 1, p: { xs: 2, sm: 2.5 }, textAlign: "left" }}
      >
        <Typography
          gutterBottom
          variant="h6"
          component="div"
          sx={{
            fontWeight: 500,
            fontSize: { xs: "1rem", sm: "1.05rem" },
            lineHeight: 1.3,
            mb: 1,
          }}
        >
          {product.name}
        </Typography>

        <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
          <Rating
            name="read-only"
            value={product.rating}
            readOnly
            precision={0.5}
            size="small"
          />
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ ml: 1, fontSize: { xs: "0.8rem", sm: "0.9rem" } }}
          >
            {product.rating}/5
          </Typography>
        </Box>

        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 1,
          }}
        >
          <Typography
            variant="h5"
            color="text.primary"
            sx={{
              fontWeight: "bold",
              fontSize: { xs: "1.1rem", sm: "1.25rem" },
            }}
          >
            ${product.price.toFixed(2)}
          </Typography>

          {product.oldPrice && (
            <>
              <Typography
                variant="body1"
                sx={{
                  textDecoration: "line-through",
                  color: "text.secondary",
                  fontSize: { xs: "0.9rem", sm: "1rem" },
                }}
              >
                ${product.oldPrice.toFixed(2)}
              </Typography>

              <Box
                sx={{
                  bgcolor: "#FF3333",
                  color: "white",
                  borderRadius: "4px",
                  px: 1,
                  py: 0.3,
                  fontSize: { xs: "0.7rem", sm: "0.75rem" },
                  fontWeight: "bold",
                }}
              >
                -{discountPercentage}%
              </Box>
            </>
          )}
        </Box>
      </CardContent>
    </Card>
  );
};

export default ProductCard;
