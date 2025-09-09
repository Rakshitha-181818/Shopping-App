import React, { useState } from 'react';
import {
  Box,
  Typography,
  Card,
  Radio,
  RadioGroup,
  FormControlLabel,
  Chip,
  TextField,
  Button,
} from '@mui/material';
 import axios from 'axios';
const PaymentPage = ({billingData,items,total, onSuccess }) => {
  const [selectedMethod, setSelectedMethod] = useState('');
  const [upiId, setUpiId] = useState('');
  const [cardDetails, setCardDetails] = useState({ number: '', expiry: '', cvv: '' });
  const [pin, setPin] = useState('');
  const [processing, setProcessing] = useState(false);
 
  // const [orderPlaced, setOrderPlaced] = useState(false);

  // const handleContinue = () => {
  //   setProcessing(true);
  //   setTimeout(() => {
  //     setProcessing(false);
  //     setOrderPlaced(true);
  //     onSuccess();
  //   }, 1000);
  // };

const handleContinue = async () => {
  if (!selectedMethod) {
    alert("Please select a payment method");
    return;
  }

  setProcessing(true);

  try {
    const res = await fetch("http://localhost:5000/api/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        billingDetails: billingData,
        paymentMethod: selectedMethod,
        cartItems: items.map((item) => ({
          productId: item._id,   // from DB
          quantity: item.quantity,
        })),
      }),
    });

    if (!res.ok) {
      const errText = await res.text();
      throw new Error(`Payment failed: ${errText}`);
    }

    const data = await res.json();
    console.log("Order saved:", data);

    onSuccess(); // move to confirmation step
  } catch (err) {
    console.error("Payment error:", err);
    alert(`Payment failed: ${err.message}`);
  } finally {
    setProcessing(false);
  }
};


    // return (
    //   <Box display="flex" justifyContent="center" alignItems="center" height="70vh">
    //     <Card sx={{ p: 4, backgroundColor: '#e9f6ec', borderRadius: 2, boxShadow: 3 }}>
    //       <Box display="flex" alignItems="center" gap={1}>
    //         <Box
    //           component="span"
    //           sx={{ width: 24, height: 24, backgroundColor: 'green', borderRadius: '4px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}
    //         >
    //           ✅
    //         </Box>
    //         <Typography variant="h6" color="green" fontWeight="bold">
    //           Order Confirmed!
    //         </Typography>
    //       </Box>
    //     </Card>
    //   </Box>
    // );
  

  return (
    <Box>
      <Card sx={{ p: 2 }}>
        <Typography variant="h6" fontWeight="bold" gutterBottom>
          Payments
        </Typography>

        <RadioGroup value={selectedMethod} onChange={(e) => setSelectedMethod(e.target.value)}>
          <FormControlLabel
            value="flipkartPayLater"
            control={<Radio />}
            label={
              <Box display="flex" alignItems="center" gap={1}>
                <Typography>Flipkart Pay Later</Typography>
                <Chip label="NEW" color="error" size="small" />
              </Box>
            }
          />
          <Typography variant="body2" ml={4} color="text.secondary">
            Buy now, pay by 10th November
          </Typography>

          <FormControlLabel
            value="upi"
            control={<Radio />}
            label={
              <Box display="flex" alignItems="center" gap={1}>
                <Typography>PhonePe (UPI, Wallet)</Typography>
                <Chip label="UPI" color="secondary" size="small" />
              </Box>
            }
          />

          {selectedMethod === 'upi' && (
            <TextField
              fullWidth
              label="Enter UPI ID"
              variant="outlined"
              sx={{ my: 2 }}
              value={upiId}
              onChange={(e) => setUpiId(e.target.value)}
            />
          )}

          <FormControlLabel
            value="card"
            control={<Radio />}
            label="Credit / Debit / ATM Card"
          />

          {selectedMethod === 'card' && (
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 1 }}>
              <TextField
                fullWidth
                label="Card Number"
                variant="outlined"
                value={cardDetails.number}
                onChange={(e) => setCardDetails({ ...cardDetails, number: e.target.value })}
              />
              <TextField
                fullWidth
                label="Expiry Date"
                variant="outlined"
                value={cardDetails.expiry}
                onChange={(e) => setCardDetails({ ...cardDetails, expiry: e.target.value })}
              />
              <TextField
                fullWidth
                label="CVV"
                variant="outlined"
                type="password"
                value={cardDetails.cvv}
                onChange={(e) => setCardDetails({ ...cardDetails, cvv: e.target.value })}
              />
              <TextField
                fullWidth
                label="Enter PIN"
                variant="outlined"
                type="password"
                value={pin}
                onChange={(e) => setPin(e.target.value)}
              />
            </Box>
          )}
          

          <FormControlLabel
            value="netBanking"
            control={<Radio />}
            label="Net Banking"
          />

          <FormControlLabel
            value="cod"
            control={<Radio />}
            label="Cash on Delivery"
          />
        </RadioGroup>

        <Button
          fullWidth
          variant="contained"
          sx={{
            mt: 3,
            py: 1.5,
            fontWeight: 'bold',
            backgroundColor: '#000',
            color: '#fff',
            fontSize: '1rem',
            borderRadius: '2rem',
            '&:hover': {
              backgroundColor: '#fff',
              color: '#000',
              border: '1px solid black',
              boxShadow: 'none',
            },
          }}
          onClick={handleContinue}
          disabled={processing}
        >
          {processing ? 'Processing...' : 'Continue'}
        </Button>
      </Card>
    </Box>
  );
};

export default PaymentPage;
