import {
  TextField, Button, Grid,
  Dialog,
  DialogActions,
  DialogTitle,
  DialogContent,
  Snackbar,
  Alert
} from '@mui/material';
import { useBid } from '../../contexts/BidContext';
import calculateBid from '../../lambda/calculateBid';
import { useState } from 'react';

export function getIndexOfLastClicked(bid, lastClicked) {
  return bid.findIndex(
    (item) => Object.keys(item)[0] === lastClicked.trim()
  );
};

export default function FormModule({ lastClicked }) {
  const [bidCalcSuccess, setBidCalcSuccess] = useState(false);
  const [open, setOpen] = useState(false);
  const { bid, setBid } = useBid();
  const [confirmationOpen, setConfirmationOpen] = useState(false);

  const handleChange = (event) => {
    const updatedBid = bid.map((obj) => {
      const key = Object.keys(obj)[0]; // Get the key of the object

      if (key === lastClicked.trim()) {
        const updatedFields = obj[key].map((field) => {
          // Update the value of the field if its name matches the event target's name
          if (Object.keys(field)[0] === event.target.name) {
            const value = Number.isNaN(parseFloat(event.target.value)) ? 0 : parseFloat(event.target.value)
            return { [event.target.name]: value };
          }
          return field;
        });
        return { [key]: updatedFields };
      }
      return obj;
    });
    setBid(updatedBid);
  };

  // close the snackbar / success alert
  const handleClose = (event, reason) => {
    if (reason === 'timeout' || event?.type === 'click') {
      setOpen(false);
    }
  };

  // Don't parse the string to float in this case
  const handleChangeString = (event) => {
    const updatedBid = bid.map((obj) => {
      const key = Object.keys(obj)[0]; // Get the key of the object

      if (key === lastClicked.trim()) {
        const updatedFields = obj[key].map((field) => {
          // Update the value of the field if its name matches the event target's name
          if (Object.keys(field)[0] === event.target.name) {
            return { [event.target.name]: event.target.value };
          }
          return field;
        });
        return { [key]: updatedFields };
      }
      return obj;
    });
    setBid(updatedBid);
  }

  const fieldMaker = () => {
    const indexOfLastClicked = getIndexOfLastClicked(bid, lastClicked);

    if (indexOfLastClicked === -1) return null;

    const allFields = Object.values(bid[indexOfLastClicked])[0];
    return allFields.map((currentField, index) => {
      const key = Object.keys(currentField)[0]
      const value = currentField[key]
      // Use a different type of TextField for Customer Information
      const isString = typeof (value) === 'string'

      return (
        // biome-ignore lint/suspicious/noArrayIndexKey: <explanation>
        <Grid key={index} item xs={12}>
          <TextField
            fullWidth
            label={key}
            name={key}
            type={isString ? 'text' : 'number'}
            onWheel={(e) => e.target.blur()}
            inputProps={{
              inputMode: 'decimal',
              step: '0.01', // Set the step to 0.01 to allow only up to 2 numbers past the decimal point
            }}
            value={value || ''}
            onChange={isString ? handleChangeString : handleChange}
          />
        </Grid>
      )
    }
    );
  };

  const handleSubmit = async () => {
    setConfirmationOpen(false)
    try {
      const response = await calculateBid(bid);
      setBidCalcSuccess(true);
      setOpen(true);
      return response;
    } catch (error) {
      console.error('Error calculating bid: ', error);
      setBidCalcSuccess(false);
    }
  };

  // Create the formatted string to display bid fields that haven't been filled in 
  function findMissingFields() {
    const missingValues = {}

    for (const module of bid) {
      for (const subModule of Object.values(module)) {
        const subMissingValues = Object.values(subModule).filter((field) => {
          const value = Object.values(field)[0]
          return value === 0 || value === ''
        })
        if (subMissingValues.length > 0) missingValues[Object.keys(module)[0]] = subMissingValues
      }
    }// Removing special characters leaves empty lines so we need 2 separate regex
    const specialCharsRegex = /(?<= )0|(?<![0-9]):(?! Number)|[{}[\]",]/g;
    const emptyLinesRegex = /^\s*[\r\n]+/gm;

    return JSON.stringify(missingValues, null, 4).replace(specialCharsRegex, '').replace(emptyLinesRegex, '')
  }

  const missingFields = findMissingFields()

  return (
    <form>
      <Grid container spacing={2} paddingBottom='30px'>
        {fieldMaker()}
      </Grid>
      <Button
        type='button'
        variant='contained'
        color='primary'
        onClick={() => setConfirmationOpen(true)}
        sx={{ width: 150, height: 50 }}
      >
        Submit
      </Button>
      <Dialog open={confirmationOpen}>
        <DialogTitle>Confirm Submission</DialogTitle>
        <DialogContent sx={{ paddingBottom: '30px' }}>
          <b>Are you sure you want to submit? {missingFields.length > 0 && 'The following fields are empty:'}</b>
        </DialogContent>
        <DialogContent sx={{ whiteSpace: 'pre-wrap' }}>
          {missingFields}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setConfirmationOpen(false)} color="primary">
            Cancel
          </Button>
          <Button onClick={handleSubmit} color="primary" autoFocus>
            Confirm
          </Button>
        </DialogActions>
      </Dialog>
      <Snackbar open={open} autoHideDuration={10000} onClose={handleClose}
        sx={{ width: '80%' }}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        {bidCalcSuccess ? (
          <Alert
            onClose={handleClose}
            severity='success'
            sx={{ width: '100%' }}
          >
            Material costs saved.
          </Alert>
        ) : (
          <Alert onClose={handleClose} severity='error' sx={{ width: '100%' }}>
            Something went wrong, please try again.
          </Alert>
        )}
      </Snackbar>
    </form>
  );
}
