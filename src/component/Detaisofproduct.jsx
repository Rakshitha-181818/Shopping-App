import React, { useState } from 'react'
import Detailsalsolikecards from './Detailsalsolikecards'
import Reviewcard from './Reviewcard'
import TuneTwoToneIcon from '@mui/icons-material/TuneTwoTone';
import Dropdown from 'react-bootstrap/Dropdown';
import { Box, Button, Rating, Tab, Tabs, ToggleButton, ToggleButtonGroup, Typography } from '@mui/material';
import { brown, indigo, teal } from '@mui/material/colors';
import img1 from '../assets/Frame 32.png'
import img33 from '../assets/Frame 33.png'
import img34 from '../assets/Frame 34.png'
import img38 from '../assets/Frame 38.png'
import img35 from '../assets/Frame 35.png'



function Detaisofproduct() {



    const [quantity, setQuantity] = useState(1);
    // console.log(quantity);
    

    const handleIncrement = () => setQuantity((prev) => prev + 1);
    const handleDecrement = () => setQuantity((prev) => Math.max(1, prev - 1));

    const [size, setSize] = useState('');
    // console.log(size);


    const handleSizeChange = (event, newSize) => {
        if (newSize !== null) {
            setSize(newSize);
        }
    }

    return (
        <>
            {/* description */}
            <div className='d-flex flex-row ms-2 mt-3 Detaisofproduct-details'>
                <div className='d-flex flex-column Detaisofproduct-small-img'>
                    <img src='https://www.jiomart.com/images/product/original/rvnmxraqrp/royar-traders-shirt-shirts-shirt-for-men-men-shirt-kids-shirt-formal-shirt-cotton-shirt-slim-fit-shirt-half-sleeve-shirt-solid-color-shirt-office-wear-shirt-summer-shirt-party-wear-shirt-stylish-shirt-green-l-product-images-rvnmxraqrp-0-202409031928.jpg?im=Resize=(500,630)' />
                    <img src='https://poshgarments.com/wp-content/uploads/2021/09/Mens-Shirt-MWS0001.jpg' />
                    <img src='https://www.jiomart.com/images/product/original/rvgfb0b5qw/royar-traders-shirt-shirts-shirt-for-men-men-shirt-kids-shirt-formal-shirt-cotton-shirt-slim-fit-shirt-half-sleeve-shirt-solid-color-shirt-office-wear-shirt-summer-shirt-party-wear-shirt-stylish-shirt-maroon-l-product-images-rvgfb0b5qw-0-202409031927.jpg?im=Resize=(500,630)' />
                </div>

                <div className='Detaisofproduct-display-img'>
                    <img src='https://poshgarments.com/wp-content/uploads/2021/09/Mens-Shirt-MWS0001.jpg' />
                </div>

                <div className='d-flex flex-column ms-3 Detaisofproduct-details-options'>
                    <h1>One Life Graphic T-shirt</h1>
                    <div className='d-flex flex-row '>
                        <Rating value={4.5} precision={0.5} readOnly sx={{ color: '#FFD700' }} />
                        <p className='ms-2'>4.5/5</p>
                    </div>
                    <div className='d-flex flex-row align-items-baseline'>
                        <h2 className='me-2'>$450</h2>
                        <Typography
                            variant="h5"
                            sx={{
                                color: 'grey.500', // gray color
                                textDecoration: 'line-through', // strikethrough
                                fontWeight: 500
                            }}
                        >
                            $300
                        </Typography>
                        <p className='p-1 ms-2 off'>-40%</p>

                    </div>
                    <p>This graphic t-shirt which is perfect for any occasion. Crafted from a soft and breathable fabric, it offers superior comfort and style.</p>
                    <hr />
                    <p>Select colors</p>
                    <div className='d-flex flex-row'>
                        <Button variant="outlined" sx={{ backgroundColor: brown[800], minWidth: 0, width: 48, height: 48, borderRadius: '50%', padding: 0, borderColor: 'grey.500', color: 'text.primary', textTransform: 'none', fontWeight: 500, }} className='me-2'></Button>
                        <Button variant="outlined" sx={{ backgroundColor: teal[900], minWidth: 0, width: 48, height: 48, borderRadius: '50%', padding: 0, borderColor: 'grey.500', color: 'text.primary', textTransform: 'none', fontWeight: 500, }} className='me-2'></Button>
                        <Button variant="outlined" sx={{ backgroundColor: indigo[900], minWidth: 0, width: 48, height: 48, borderRadius: '50%', padding: 0, borderColor: 'grey.500', color: 'text.primary', textTransform: 'none', fontWeight: 500, }}></Button>
                    </div>
                    <hr />
                    <div>
                        <p>Choose Size</p>
                        <div>
                            <ToggleButtonGroup
                                value={size}
                                exclusive
                                onChange={handleSizeChange}
                                sx={{
                                    gap: 2,
                                    '& .MuiToggleButtonGroup-grouped': {
                                        borderRadius: '999px !important',
                                        border: 'none',
                                        margin: 0,
                                    },
                                }}
                            >
                                {['Small', 'Medium', 'Large', 'X-Large'].map((label) => (
                                    <ToggleButton
                                        key={label}
                                        value={label}
                                        disableRipple
                                        sx={{
                                            borderRadius: '999px',
                                            px: 4,
                                            py: 1,
                                            fontWeight: 500,
                                            textTransform: 'none',
                                            fontSize: '1rem',
                                            border: 'none',
                                            backgroundColor: '#f0f0f0',
                                            color: '#888',
                                            '&.Mui-selected': {
                                                backgroundColor: '#000',
                                                color: '#fff',
                                            },
                                            '&.Mui-selected:hover': {
                                                backgroundColor: '#000',
                                            },
                                            '&:hover': {
                                                backgroundColor: '#e0e0e0',
                                            },
                                        }}
                                    >
                                        {label}
                                    </ToggleButton>
                                ))}
                            </ToggleButtonGroup>

                        </div>
                    </div>
                    <hr />
                    <br/>
                    <div className='d-flex flex-row'>
                        <div className='me-3'>
                            <Box
                                sx={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    backgroundColor: '#f3f3f3',
                                    borderRadius: '999px',
                                    px: 2,
                                    py: 0.5,
                                    width: 'fit-content',
                                }}
                            >
                                <Button
                                    onClick={handleDecrement}
                                    sx={{ minWidth: 32, px: 0, fontSize: 20, color: 'black' }}
                                >
                                    -
                                </Button>

                                <Typography sx={{ mx: 2, minWidth: 16, textAlign: 'center' }}>
                                    {quantity}
                                </Typography>

                                <Button
                                    onClick={handleIncrement}
                                    sx={{ minWidth: 32, px: 0, fontSize: 20, color: 'black' }}
                                >
                                    +
                                </Button>
                            </Box>
                        </div>
                        <div>
                            <Button
                                variant="contained"
                                sx={{
                                    backgroundColor: '#000',
                                    color: '#fff',
                                    borderRadius: '999px',
                                    width: '500px',
                                    py: 1.5,
                                    textTransform: 'none',
                                    fontWeight: 500,
                                    fontSize: '1rem',
                                    '&:hover': {
                                        backgroundColor: '#222',
                                    },
                                }}
                            >
                                Add to Cart
                            </Button>

                        </div>
                    </div>

                </div>

            </div>


            {/* reveiws */}
            <div className='d-flex flex-column ms-2 mt-5  Detaisofproductreview'>
                <div>
                    <Box sx={{ width: '100%', borderBottom: 1, borderColor: 'divider' }}>
                        <Tabs
                            variant="fullWidth"
                            centered
                            textColor="inherit"
                        // TabIndicatorProps={{ style: { backgroundColor: '#000', height: 2 } }}
                        >
                            <Tab label="Product Details" />
                            <Tab label="Rating & Reviews" />
                            <Tab label="FAQs" />
                        </Tabs>
                    </Box>
                </div>
                <div className='d-flex flex-row mt-2 ms-4 justify-content-between'>

                    <div className="d-flex align-items-center">
                        <h3 className="me-2" style={{ fontWeight: 'bold' }}>All Reviews</h3>
                        <span>(451)</span>
                    </div>



                    <div className='d-flex flex-row ms-2 justify-content-between align-items-baseline me-2'>
                        <div>
                            <TuneTwoToneIcon style={{ borderRadius: '50%' }} />
                        </div>
                        <div>
                            <Dropdown >
                                <Dropdown.Toggle id="dropdown-autoclose-true " className="rounded-pill px-4 py-2 bg-secondary ms-3 me-3 border-0">
                                    Latest
                                </Dropdown.Toggle>
                            </Dropdown>
                        </div>
                        <Button variant="outlined" className='rounded-pill px-4 py-2 bg-dark text-white'>Write a review</Button>
                    </div>
                </div>

                <div className='d-flex flex-row flex-wrap justify-content-around mt-4'>
                    <Reviewcard rating={2} name='Samantha D.' discription='I absolutely love this t-shirt! The design is unique and the fabric feels so comfortable. As a fellow designer, I appreciate the attention to detail. Its become my favorite go-to shirt.' date='Posted on August 14, 2023' />
                    <Reviewcard rating={2} name='Alex M.' discription='The t-shirt exceeded my expectations! The quality is top-notch. Beind myself, aesthetics, and definitely gets a thumbs up from me' date='Posted on August 15, 2023' />
                    <Reviewcard rating={2} name='Ethan R.' discription='This t-shirt is a must-have for anyone who appreciates good design. The minimalistic yet stylish pattern caught my eye, and the fit is perfect. I can see the designers touch in every aspect of this shirt.' date='Posted on August 16, 2023' />
                    <Reviewcard rating={2} name='Olivia P.' discription='As a UI/UX enthusiast, I value simplicity and functionality. This t-shirt not only represents those principles but also feels great to wear. Its evident that the designer poured their creativity into making this t-shirt stand out.' date='Posted on August 17, 2023' />
                    <Reviewcard rating={2} name='Liam K.' discription='This t-shirt is a fusion of comfort and creativity. The fabric is soft, and the design speaks volumes about the designers skill. Its like wearing a piece of art that refiects my passion for both design and fashion.' date='Posted on August 18, 2023' />
                    <Reviewcard rating={2} name='Ava H.' discription='I am not just wearing a t-shirt; I wearing a piece of design philosophy, The intricate details and thoughtful layout of the design make this shirt a conversation starte.' date='Posted on August 19, 2023' />
                </div>
                <div className='d-flex flex-row flex-wrap justify-content-center mt-3'>
                    <Button variant="outlined" className='rounded-pill px-4 py-2 border-1 border-secondary text-dark'>load more reviews</Button>
                </div>


            </div>

            {/* youmight alsolike */}
            <div className='d-flex flex-column ms-4 mt-5 Detaisofproduct-similar-products'>
                <h1>YOU MIGHT ALSO LIKE</h1>
                <div className='d-flex flex-row'>
                    <Detailsalsolikecards image={img1} name='Polo with Contrast Trims' rating={4.0} price={212} originalprice='$242' discount='20' />
                    <Detailsalsolikecards image={img33} name='Gradient Graphic T-shirt' rating={3.5} price={145} originalprice='$200' discount='5' />
                    <Detailsalsolikecards image={img34} name='Polo with Tipping Details' rating={4.5} price={180} originalprice='$300' discount='40' />
                    <Detailsalsolikecards image={img38} name='Black Striped T-shirt' rating={5.0} price={120} originalprice='$150' discount='30' />
                    <Detailsalsolikecards image={img35} name='COURAGE GRAPHIC T-SHIRT' rating={4.0} price={212} originalprice='' discount='0' />
                </div>
            </div>




        </>
    )
}

export default Detaisofproduct;
