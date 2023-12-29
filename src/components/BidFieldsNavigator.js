import React from 'react';
import Button from '@mui/material/Button';

// This component generates buttons based on the bid array and handles click events
export default function BidFieldsNavigator(props) {
  const createNavigatorButtons = () => {
    return props.bid.map((item, index) => (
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
