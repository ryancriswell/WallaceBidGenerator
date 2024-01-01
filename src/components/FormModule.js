import React from 'react';
import { TextField, Button, Grid } from '@mui/material';
import useBid from '../states/useBid';
import calculateBid from '../lambda/calculateBid';

export default function FormModule(props) {
  const { bid, setBid } = useBid();
  const getIndexOfLastClicked = () => {
    return bid.findIndex(
      (item) => Object.keys(item)[0] === props.lastClicked.trim()
    );
  };

  const handleChange = (event) => {
    const updatedBid = bid.map((obj) => {
      if (Object.keys(obj)[0] === props.lastClicked.trim()) {
        const updatedFields = obj[props.lastClicked.trim()].map((x) => {
          return x.name === event.target.name
            ? { ...x, value: parseInt(event.target.value) }
            : x;
        });
        return { [props.lastClicked.trim()]: updatedFields };
      }
      return obj;
    });

    setBid(updatedBid);
  };

  const fieldMaker = () => {
    const indexOfLastClicked = getIndexOfLastClicked();

    if (indexOfLastClicked === -1) return null;

    const allFields = Object.values(bid[indexOfLastClicked])[0];

    return allFields.map((currentField, index) => (
      <Grid key={index} item xs={12}>
        <TextField
          fullWidth
          label={currentField.name}
          name={currentField.name}
          type='number'
          value={currentField.value || ''}
          onChange={handleChange}
        />
      </Grid>
    ));
  };

  const handleSubmit = async () => {
    const response = await calculateBid(bid);
    // console.log(response);
    return response;
  };

  return (
    <form>
      <Grid container spacing={2}>
        {fieldMaker()}
      </Grid>
      <Button
        type='button'
        onClick={handleSubmit}
        variant='contained'
        color='primary'
      >
        Submit
      </Button>
    </form>
  );
}
