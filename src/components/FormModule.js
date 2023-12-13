import React from 'react';
import { TextField, Button, Grid } from '@mui/material';

export default function FormModule(props) {
  const getIndexOfLastClicked = () => {
    return props.bid.findIndex(
      (item) => Object.keys(item)[0] === props.lastClicked.trim()
    );
  };

  const handleChange = (event) => {
    const updatedBid = props.bid.map((obj) => {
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

    props.setBid(updatedBid);
  };

  const fieldMaker = () => {
    const indexOfLastClicked = getIndexOfLastClicked();

    if (indexOfLastClicked === -1) return null;

    const allFields = Object.values(props.bid[indexOfLastClicked])[0];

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

  return (
    <form>
      <Grid container spacing={2}>
        {fieldMaker()}
      </Grid>
      <Button variant='contained' color='primary'>
        Submit
      </Button>
    </form>
  );
}
