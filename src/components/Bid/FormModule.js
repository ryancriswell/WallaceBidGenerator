import React from 'react';
import { TextField, Button, Grid } from '@mui/material';
import useBid from '../../states/useBid';
import calculateBid from '../../lambda/calculateBid';

export default function FormModule(props) {
  const { bid, setBid } = useBid();
  const getIndexOfLastClicked = () => {
    return bid.findIndex(
      (item) => Object.keys(item)[0] === props.lastClicked.trim()
    );
  };

  const handleChange = (event) => {
    const updatedBid = bid.map((obj) => {
        const key = Object.keys(obj)[0]; // Get the key of the object
        if (key === props.lastClicked.trim()) {
            const updatedFields = obj[key].map((field) => {
                // Update the value of the field if its name matches the event target's name
                if (Object.keys(field)[0] === event.target.name) {
                    return { [event.target.name]: parseInt(event.target.value) };
                }
                return field;
            });
            return { [key]: updatedFields };
        }
        return obj;
    });
    console.log(updatedBid);
    setBid(updatedBid);
  };

  const fieldMaker = () => {
    const indexOfLastClicked = getIndexOfLastClicked();

    if (indexOfLastClicked === -1) return null;

    const allFields = Object.values(bid[indexOfLastClicked])[0];
    console.log("bid[indexOfLastClicked]", bid[indexOfLastClicked])
    console.log("allFields", allFields)

    return allFields.map((currentField, index) => {
      const key = Object.keys(currentField)[0]
      return (
        <Grid key={index} item xs={12}>
          <TextField
            fullWidth
            label={key}
            name={key}
            type='number'
            value={currentField[key] || ''}
            onChange={handleChange}
          />
        </Grid>
        )
      } 
    );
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
