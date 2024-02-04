import React from 'react';
import Button from '@mui/material/Button';
import useBid from '../../states/useBid';

// This component generates buttons based on the bid array and handles click events
export default function BidFieldsNavigator(props) {
  console.log("BidFieldsNavigator loaded")
  const { bid } = useBid();
  const createNavigatorButtons = () => {
    return bid.map((item, index) => (
      <Button
        key={index}
        variant='contained'
        onClick={() => props.onClick(index)}
        className='bid-fields' // You can replace this class with custom styles
      >
        {props.getButtonText(index)}
      </Button>
    ));
  };

  return (
    <div style={{ display: 'flex', gap: '10px' }}>
      {createNavigatorButtons()}
    </div>
  );
}
