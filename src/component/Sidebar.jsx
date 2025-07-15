import { useState } from "react";
import {
  Box,
  Typography,
  Slider,
  Button,
  Divider,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  List,
  ListItemButton,
  ListItemText,
  Breadcrumbs,
  Link,
  useMediaQuery,
} from "@mui/material";
import { useTheme } from "@mui/material/styles";
import CheckIcon from "@mui/icons-material/Check";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import TuneIcon from "@mui/icons-material/Tune";

const sizes = [
  "XX-small",
  "X-small",
  "Small",
  "Medium",
  "Large",
  "X-Large",
  "XX-Large",
  "3X-Large",
  "4X-Large",
];
const colors = [
  "Green",
  "Red",
  "Yellow",
  "Orange",
  "SkyBlue",
  "Blue",
  "Purple",
  "pink",
  "White",
  "Black",
];
const dressStyles = ["Casual", "Formal", "Party", "Gym"];

function Sidebar({ onFilter }) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const [priceRange, setPriceRange] = useState([0, 500]);
  const [selectedSizes, setSelectedSizes] = useState([]);
  const [selectedColor, setSelectedColor] = useState([]);
  const [selectedStyles, setSelectedStyles] = useState([]);
  const [showFilters, setShowFilters] = useState(!isMobile);

  const toggleFilters = () => {
    setShowFilters((prev) => !prev);
  };

  const applyFilters = () => {
    onFilter({
      price: priceRange,
      sizes: selectedSizes,
      colors: selectedColor,
      dressStyles: selectedStyles,
    });
  };

  const handleSizeChange = (size) => {
    setSelectedSizes((prev) =>
      prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size]
    );
  };

  return (
    <Box>
      {/* Breadcrumb */}
      <Breadcrumbs
        separator="›"
        aria-label="breadcrumb"
        sx={{ fontSize: 14, mb: 2 }}
      >
        <Link underline="hover" color="inherit" href="/">
          Home
        </Link>
        <Typography color="text.primary" fontWeight={500} fontSize={14}>
          Casual
        </Typography>
      </Breadcrumbs>

      {/* Filters Box */}
      <Box
        sx={{
          width: "100%",
          minHeight: isMobile ? "auto" : "1220px",
          maxHeight: isMobile ? "40vh" : "none",
          overflowY: isMobile ? "auto" : "visible",
          padding: 2,
          border: "1px solid #eee",
          borderRadius: 4,
          backgroundColor: "#fff",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Filters Header + Toggle Icon */}
        <Box
          display="flex"
          alignItems="center"
          justifyContent="space-between"
          sx={{ mb: 1 }}
        >
          <Typography fontWeight="bold">Filters</Typography>
          <TuneIcon
            fontSize="small"
            onClick={toggleFilters}
            sx={{ cursor: "pointer" }}
          />
        </Box>

        <Divider sx={{ mb: 1 }} />

        {/* Conditionally rendered full filter content */}
        {showFilters && (
          <>
            {/* Price Filter */}
            <Accordion defaultExpanded elevation={0}>
              <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                <Typography fontWeight="bold">Price</Typography>
              </AccordionSummary>
              <AccordionDetails>
                <Box px={1}>
                  <Slider
                    value={priceRange}
                    onChange={(e, newValue) => setPriceRange(newValue)}
                    valueLabelDisplay="off"
                    min={0}
                    max={500}
                    sx={{
                      color: "black",
                      height: 4,
                      "& .MuiSlider-thumb": {
                        width: 20,
                        height: 20,
                        backgroundColor: "black",
                        border: "2px solid white",
                      },
                      "& .MuiSlider-track": { backgroundColor: "black" },
                      "& .MuiSlider-rail": { backgroundColor: "#e0e0e0" },
                    }}
                  />
                  <Box display="flex" justifyContent="space-between" mt={-1}>
                    <Typography variant="body2">${priceRange[0]}</Typography>
                    <Typography variant="body2">${priceRange[1]}</Typography>
                  </Box>
                </Box>
              </AccordionDetails>
            </Accordion>

            <Divider sx={{ my: 2 }} />

            {/* Colors */}
            <Typography fontWeight="bold" sx={{ mt: 3, mb: 1 }}>
              Colors
            </Typography>
            <Box display="flex" flexWrap="wrap" gap={1}>
              {colors.map((color) => (
                <Box
                  key={color}
                  onClick={() =>
                    setSelectedColor((prev) => (prev === color ? "" : color))
                  }
                  sx={{
                    width: 32,
                    height: 32,
                    borderRadius: "50%",
                    backgroundColor: color,
                    border: "1px solid #999",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    outline:
                      selectedColor === color ? "1px solid grey" : "none",
                    "&:hover": {
                      opacity: 0.8,
                    },
                  }}
                >
                  {selectedColor === color && (
                    <CheckIcon
                      sx={{
                        color: color === "black" ? "white" : "black",
                        fontSize: 18,
                      }}
                    />
                  )}
                </Box>
              ))}
            </Box>

            <Divider sx={{ my: 2 }} />

            {/* Sizes */}
            <Typography fontWeight="bold" sx={{ mt: 3, mb: 1 }}>
              Size
            </Typography>
            <Box display="flex" flexWrap="wrap" gap={1}>
              {sizes.map((size) => (
                <Button
                  key={size}
                  variant={
                    selectedSizes.includes(size) ? "contained" : "outlined"
                  }
                  onClick={() => handleSizeChange(size)}
                  sx={{
                    borderRadius: "20px",
                    textTransform: "none",
                    minWidth: "auto",
                    padding: "6px 16px",
                    backgroundColor: selectedSizes.includes(size)
                      ? "black"
                      : "#f0f0f0",
                    color: selectedSizes.includes(size) ? "#fff" : "#000",
                    "&:hover": {
                      backgroundColor: selectedSizes.includes(size)
                        ? "#333"
                        : "#ddd",
                    },
                  }}
                >
                  {size}
                </Button>
              ))}
            </Box>

            <Divider sx={{ my: 2 }} />

            {/* Dress Style */}
            <Accordion elevation={0} defaultExpanded>
              <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                <Typography fontWeight="bold">Dress Style</Typography>
              </AccordionSummary>
              <AccordionDetails>
                <List disablePadding>
                  {dressStyles.map((style) => (
                    <ListItemButton
                      key={style}
                      onClick={() => setSelectedStyles([style])}
                      selected={selectedStyles.includes(style)}
                      sx={{
                        pl: 1,
                        pr: 1,
                        justifyContent: "space-between",
                        borderRadius: 1,
                        mb: 0.5,
                      }}
                    >
                      <ListItemText primary={style} />
                      <ChevronRightIcon />
                    </ListItemButton>
                  ))}
                </List>
              </AccordionDetails>
            </Accordion>

            {/* Apply Filter Button */}
            <Button
              variant="contained"
              onClick={applyFilters}
              sx={{
                mt: 2,
                borderRadius: 62,
                pt: 1,
                pb: 1,
                px: 3,
                width: "100%",
                backgroundColor: "black",
                color: "white",
                textTransform: "none",
              }}
            >
              Apply Filter
            </Button>
          </>
        )}
      </Box>
    </Box>
  );
}

export default Sidebar;
