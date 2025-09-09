import React from "react";
import {
  Box,
  Typography,
  Grid,
  Card,
  CardMedia,
  CardContent,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import casualImg from "../assets/casual.png";
import formalImg from "../assets/formal.png";
import partyImg from "../assets/party.png";
import gymImg from "../assets/gym.png";

const DressStyleSection = () => {
  const navigate = useNavigate();

  const styles = [
    { name: "Casual", image: casualImg },
    { name: "Formal", image: formalImg },
    { name: "Party", image: partyImg },
    { name: "Gym", image: gymImg },
  ];

  // const handleStyleClick = (styleName) => {
  //   const targetUrl = `/products?dressStyle=${encodeURIComponent(styleName)}`;
  //   console.log("Navigating to:", targetUrl); // 👈 add this
  //   navigate(targetUrl);
  // };

  const handleStyleClick = (styleName) => {
  navigate(`/products?dressStyle=${encodeURIComponent(styleName)}`);
};


  return (
    <Box
      sx={{
        width: "100%",
        maxWidth: "1240px",
        mx: "auto",
        mt: { xs: 6, md: 10 },
        bgcolor: "#fff",
        borderRadius: "40px",
        px: { xs: 2, sm: 3, md: 4 },
        py: { xs: 4, md: 6 },
        boxShadow: "0 10px 30px rgba(0,0,0,0.05)",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-start",
      }}
    >
      <Typography
        variant="h3"
        sx={{
          textAlign: "center",
          fontWeight: 700,
          fontSize: { xs: "1.8rem", sm: "2.2rem", md: "2.5rem" },
          color: "#000",
          mb: { xs: 4, md: 6 },
          textTransform: "uppercase",
        }}
      >
        Browse By Dress Style
      </Typography>

      <Grid container spacing={{ xs: 2, sm: 3, md: 4 }} justifyContent="center">
        {styles.map((style, index) => (
          <Grid
            key={index}
            sx={{ flexBasis: { xs: "100%", sm: "48%", md: "45%" } }}
          >
            <Card
              onClick={() => handleStyleClick(style.name)}
              sx={{
                cursor: "pointer",
                borderRadius: 3,
                height: { xs: 220, sm: 260, md: 280 },
                bgcolor: "#FFFF",
                overflow: "hidden",
                position: "relative",
                transition: "all 0.3s ease",
                "&:hover": {
                  transform: "translateY(-5px)",
                  boxShadow: "0 10px 30px rgba(0,0,0,0.15)",
                },
              }}
            >
              <CardMedia
                component="img"
                image={style.image}
                alt={style.name}
                sx={{
                  height: "100%",
                  width: "100%",
                  objectFit: "cover",
                  filter: "brightness(0.9)",
                  bgcolor: "#FFF",
                }}
              />
              <CardContent
                sx={{
                  position: "absolute",
                  top: 20,
                  left: 20,
                  borderRadius: 2,
                  px: 2,
                  py: 1,
                }}
              >
                <Typography
                  variant="h5"
                  sx={{ fontWeight: "bold", color: "#000" }}
                >
                  {style.name}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default DressStyleSection;
