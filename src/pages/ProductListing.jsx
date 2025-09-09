// import React, { useState, useEffect } from "react";
// import ProductCard from "../component/ProductCard";
// // import productsData from "../data/mockData";
// import Sidebar from "../component/Sidebar";
// import {
//   Pagination,
//   IconButton,
//   Box,
//   Typography,
//   useMediaQuery,
// } from "@mui/material";
// import ArrowBackIcon from "@mui/icons-material/ArrowBack";
// import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
// import { useTheme } from "@mui/material/styles";
// import {  useParams,useLocation, useNavigate } from "react-router-dom";
// import axios from "axios";

// function ProductListing() {
//   const location = useLocation();
//   const { category } = useParams();
//   // const selectedStyle = new URLSearchParams(location.search).get("style");
//   const navigate = useNavigate();

// const queryParams = new URLSearchParams(location.search);
//   const styleFilter = queryParams.get("style");


//   useEffect(() => {
//     if (selectedStyle && allProducts.length > 0) {
//       const filtered = allProducts.filter(
//         (product) =>
//           product.dressStyle.toLowerCase() === selectedStyle.toLowerCase()
//       );
//       setFilteredProducts(filtered);
//       setPage(1);
//     } else {
//       setFilteredProducts(allProducts);
//     }
//   }, [selectedStyle, allProducts]);

//   const [allProducts, setAllProducts] = useState([]);
//   const [filteredProducts, setFilteredProducts] = useState([]);
//   const ITEMS_PER_PAGE = 9;
//   const [page, setPage] = useState(1);

//   const theme = useTheme();
//   const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
//   const isTablet = useMediaQuery(theme.breakpoints.between("sm", "md"));

//   useEffect(() => {
//     const fetchProducts = async () => {
//       try {
//          let url = "http://localhost:5000/api/products";
//         // if (category) {
//         //   url = `http://localhost:5000/api/products/category/${category}`;
//         if (styleFilter) {
//           url += `?style=${styleFilter}`;
//         }

//         const response = await axios.get(url);
//         setAllProducts(response.data);
//         setFilteredProducts(response.data);
//       } catch (err) {
//         console.error("Failed to fetch products:", err);
//       }
//     };
//     fetchProducts();
//   }, [styleFilter]);
//   const handleFilter = ({ price, sizes, colors, dressStyles }) => {
//     const filtered = allProducts.filter((product) => {
//       const inPrice =
//         product.priceRange &&
//         product.priceRange[0] <= price[1] &&
//         product.priceRange[1] >= price[0];

//       const inSize =
//         !sizes ||
//         sizes.length === 0 ||
//         sizes.some((s) => product.size.includes(s));

//       const inColor =
//         !colors || colors.length === 0 || colors.includes(product.color);

//       const inStyle =
//         !dressStyles ||
//         dressStyles.length === 0 ||
//         dressStyles.includes(product.dressStyle);

//       return inPrice && inSize && inColor && inStyle;
//     });

//     setPage(1);
//     setFilteredProducts(filtered);
//   };

//   const paginatedProducts = filteredProducts.slice(
//     (page - 1) * ITEMS_PER_PAGE,
//     page * ITEMS_PER_PAGE
//   );

//   return (
//     <Box mt={7}>
//       <Box
//         display="flex"
//         flexDirection={isMobile ? "column" : "row"}
//         px={isMobile ? 1 : 2}
//       >
//         {/* Sidebar */}
//         <Box
//           sx={{
//             width: isMobile ? "100%" : isTablet ? 220 : 295,
//             mr: isMobile ? 0 : 3,
//             mb: isMobile ? 3 : 0,
//           }}
//         >
//           <Sidebar onFilter={handleFilter} />
//         </Box>

//         {/* Products & Pagination */}
//         <Box flexGrow={1}>
//           {/* Header Row */}
//           <Box
//             display="flex"
//             justifyContent="space-between"
//             alignItems="center"
//             flexDirection={isMobile ? "column" : "row"}
//             mb={2}
//             gap={1}
//           >
//             <Typography variant="h6" fontWeight="bold">
//               Casual
//             </Typography>

//             <Box display="flex" alignItems="center" gap={2}>
//               <Typography variant="body2" color="text.secondary">
//                 Showing {(page - 1) * ITEMS_PER_PAGE + 1}–
//                 {Math.min(page * ITEMS_PER_PAGE, filteredProducts.length)} of{" "}
//                 {filteredProducts.length} results
//               </Typography>
//               <Box display="flex" alignItems="center" gap={1}>
//                 <Typography variant="body2">Sort by:</Typography>
//                 <select
//                   style={{
//                     padding: "6px 12px",
//                     border: "1px solid #ccc",
//                     borderRadius: "4px",
//                   }}
//                 >
//                   <option>Most Popular</option>
//                   <option>Price: Low to High</option>
//                   <option>Price: High to Low</option>
//                   <option>Newest First</option>
//                 </select>
//               </Box>
//             </Box>
//           </Box>

//           {/* Product Grid */}
//           <Box
//             display="grid"
//             gridTemplateColumns={{
//               xs: "repeat(2, 1fr)",
//               sm: "repeat(2, 1fr)",
//               md: "repeat(3, 1fr)",
//             }}
//             gap={2}
//           >
//             {paginatedProducts.map((product) => (
//               <ProductCard
//                 key={product.id}
//                 product={product}
//                 height={isMobile ? 300 : isTablet ? 320 : 340}
//                 onClick={() =>
//                   navigate("/product-detail", { state: { product } })
//                 }
//               />
//             ))}

//             {/* Pagination inside Grid */}
//             <Box
//               gridColumn={{
//                 xs: "1 / span 2",
//                 sm: "1 / span 2",
//                 md: "1 / span 3",
//               }}
//               display="flex"
//               justifyContent="space-between"
//               alignItems="center"
//               mt={2}
//             >
//               {/* Previous Button */}
//               <IconButton
//                 onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
//                 disabled={page === 1}
//                 sx={{
//                   border: "1px solid black",
//                   borderRadius: "5px",
//                   color: "black",
//                   width: 150,
//                   height: 40,
//                 }}
//               >
//                 <ArrowBackIcon sx={{ fontSize: 16, mr: 0.5 }} />
//                 <Typography>Previous</Typography>
//               </IconButton>

//               {/* Page Numbers */}
//               <Pagination
//                 count={Math.ceil(filteredProducts.length / ITEMS_PER_PAGE)}
//                 page={page}
//                 onChange={(e, value) => {
//                   setPage(value);
//                   window.scrollTo({ top: 0, behavior: "smooth" });
//                 }}
//                 shape="rounded"
//                 siblingCount={1}
//                 boundaryCount={1}
//                 hidePrevButton
//                 hideNextButton
//                 sx={{
//                   "& .MuiPaginationItem-root": {
//                     borderRadius: "5px",
//                     minWidth: 36,
//                     fontWeight: "bold",
//                   },
//                 }}
//               />

//               {/* Next Button */}
//               <IconButton
//                 onClick={() =>
//                   setPage((prev) =>
//                     Math.min(
//                       prev + 1,
//                       Math.ceil(filteredProducts.length / ITEMS_PER_PAGE)
//                     )
//                   )
//                 }
//                 disabled={
//                   page === Math.ceil(filteredProducts.length / ITEMS_PER_PAGE)
//                 }
//                 sx={{
//                   border: "1px solid black",
//                   borderRadius: "5px",
//                   color: "black",
//                   width: 150,
//                   height: 40,
//                 }}
//               >
//                 <Typography>Next</Typography>
//                 <ArrowForwardIcon sx={{ fontSize: 16, ml: 0.5 }} />
//               </IconButton>
//             </Box>
//           </Box>
//         </Box>
//       </Box>
//     </Box>
//   );
// }

// export default ProductListing;



import React, { useState, useEffect } from "react";
import ProductCard from "../component/ProductCard";
import Sidebar from "../component/Sidebar";
import {
  Pagination,
  IconButton,
  Box,
  Typography,
  useMediaQuery,
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { useTheme } from "@mui/material/styles";
import { useParams, useLocation, useNavigate } from "react-router-dom";
import axios from "axios";

function ProductListing() {
  const location = useLocation();
  const { category } = useParams();
  const navigate = useNavigate();

  const queryParams = new URLSearchParams(location.search);
  const selectedStyle = queryParams.get("dressStyle"); // ✅ renamed back to selectedStyle

  const [allProducts, setAllProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const ITEMS_PER_PAGE = 9;
  const [page, setPage] = useState(1);

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const isTablet = useMediaQuery(theme.breakpoints.between("sm", "md"));

  // ✅ Fetch products from API
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        let url = "http://localhost:5000/api/products";
        if (selectedStyle) {
          url += `?dressStyle=${encodeURIComponent(selectedStyle)}`;
        }
        const response = await axios.get(url);
        setAllProducts(response.data);
        setFilteredProducts(response.data);
      } catch (err) {
        console.error("Failed to fetch products:", err);
      }
    };
    fetchProducts();
  }, [selectedStyle]);

  // ✅ Re-filter when selectedStyle changes
  useEffect(() => {
    if (selectedStyle && allProducts.length > 0) {
      const filtered = allProducts.filter(
        (product) =>
          product.dressStyle.toLowerCase() === selectedStyle.toLowerCase()
      );
      setFilteredProducts(filtered);
      setPage(1);
    } else {
      setFilteredProducts(allProducts);
    }
  }, [selectedStyle, allProducts]);

  const handleFilter = ({ price, sizes, colors, dressStyles }) => {
    const filtered = allProducts.filter((product) => {
      const inPrice =
        product.priceRange &&
        product.priceRange[0] <= price[1] &&
        product.priceRange[1] >= price[0];

      const inSize =
        !sizes ||
        sizes.length === 0 ||
        sizes.some((s) => product.size.includes(s));

      const inColor =
        !colors || colors.length === 0 || colors.includes(product.color);

      const inStyle =
        !dressStyles ||
        dressStyles.length === 0 ||
        dressStyles.includes(product.dressStyle);

      return inPrice && inSize && inColor && inStyle;
    });

    setPage(1);
    setFilteredProducts(filtered);
  };

  const paginatedProducts = filteredProducts.slice(
    (page - 1) * ITEMS_PER_PAGE,
    page * ITEMS_PER_PAGE
  );

  return (
    <Box mt={7}>
      <Box
        display="flex"
        flexDirection={isMobile ? "column" : "row"}
        px={isMobile ? 1 : 2}
      >
        {/* Sidebar */}
        <Box
          sx={{
            width: isMobile ? "100%" : isTablet ? 220 : 295,
            mr: isMobile ? 0 : 3,
            mb: isMobile ? 3 : 0,
          }}
        >
          <Sidebar onFilter={handleFilter} />
        </Box>

        {/* Products & Pagination */}
        <Box flexGrow={1}>
          {/* Header Row */}
          <Box
            display="flex"
            justifyContent="space-between"
            alignItems="center"
            flexDirection={isMobile ? "column" : "row"}
            mb={2}
            gap={1}
          >
            <Typography variant="h6" fontWeight="bold">
              {selectedStyle || category || "All Products"}
            </Typography>

            <Box display="flex" alignItems="center" gap={2}>
              <Typography variant="body2" color="text.secondary">
                Showing {(page - 1) * ITEMS_PER_PAGE + 1}–
                {Math.min(page * ITEMS_PER_PAGE, filteredProducts.length)} of{" "}
                {filteredProducts.length} results
              </Typography>
              <Box display="flex" alignItems="center" gap={1}>
                <Typography variant="body2">Sort by:</Typography>
                <select
                  style={{
                    padding: "6px 12px",
                    border: "1px solid #ccc",
                    borderRadius: "4px",
                  }}
                >
                  <option>Most Popular</option>
                  <option>Price: Low to High</option>
                  <option>Price: High to Low</option>
                  <option>Newest First</option>
                </select>
              </Box>
            </Box>
          </Box>

          {/* Product Grid */}
          <Box
            display="grid"
            gridTemplateColumns={{
              xs: "repeat(2, 1fr)",
              sm: "repeat(2, 1fr)",
              md: "repeat(3, 1fr)",
            }}
            gap={2}
          >
            {paginatedProducts.map((product) => (
              <ProductCard
                key={product._id}
                product={product}
                height={isMobile ? 300 : isTablet ? 320 : 340}
                onClick={() =>
                  navigate(`/product-detail/${product._id}`, { state: { product } })
                }
              />
            ))}

            {/* Pagination inside Grid */}
            <Box
              gridColumn={{
                xs: "1 / span 2",
                sm: "1 / span 2",
                md: "1 / span 3",
              }}
              display="flex"
              justifyContent="space-between"
              alignItems="center"
              mt={2}
            >
              {/* Previous Button */}
              <IconButton
                onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
                disabled={page === 1}
                sx={{
                  border: "1px solid black",
                  borderRadius: "5px",
                  color: "black",
                  width: 150,
                  height: 40,
                }}
              >
                <ArrowBackIcon sx={{ fontSize: 16, mr: 0.5 }} />
                <Typography>Previous</Typography>
              </IconButton>

              {/* Page Numbers */}
              <Pagination
                count={Math.ceil(filteredProducts.length / ITEMS_PER_PAGE)}
                page={page}
                onChange={(e, value) => {
                  setPage(value);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                shape="rounded"
                siblingCount={1}
                boundaryCount={1}
                hidePrevButton
                hideNextButton
                sx={{
                  "& .MuiPaginationItem-root": {
                    borderRadius: "5px",
                    minWidth: 36,
                    fontWeight: "bold",
                  },
                }}
              />

              {/* Next Button */}
              <IconButton
                onClick={() =>
                  setPage((prev) =>
                    Math.min(
                      prev + 1,
                      Math.ceil(filteredProducts.length / ITEMS_PER_PAGE)
                    )
                  )
                }
                disabled={
                  page === Math.ceil(filteredProducts.length / ITEMS_PER_PAGE)
                }
                sx={{
                  border: "1px solid black",
                  borderRadius: "5px",
                  color: "black",
                  width: 150,
                  height: 40,
                }}
              >
                <Typography>Next</Typography>
                <ArrowForwardIcon sx={{ fontSize: 16, ml: 0.5 }} />
              </IconButton>
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

export default ProductListing;
