import { TextField, Button, Grid,
  Dialog,
  DialogActions,
  DialogTitle,
  DialogContent,
  Snackbar,
  Alert
 } from '@mui/material';
import useBid from '../../states/useBid';
import calculateBid from '../../lambda/calculateBid';
import { useState } from 'react';

export default function FormModule(props) {
  const [bidCalcSuccess, setBidCalcSuccess] = useState(false);
  const [open, setOpen] = useState(false);
  const { bid, setBid } = useBid();
  const [confirmationOpen, setConfirmationOpen] = useState(false);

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
                    return { [event.target.name]: parseFloat(event.target.value) };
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
    if (reason === 'timeout' || event?.type === 'click'){
      setOpen(false);
    }
  };

  const handleChangeString = (event) => {
      const updatedBid = bid.map((obj) => {
          const key = Object.keys(obj)[0]; // Get the key of the object
          if (key === props.lastClicked.trim()) {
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
    const indexOfLastClicked = getIndexOfLastClicked();

    if (indexOfLastClicked === -1) return null;

    const allFields = Object.values(bid[indexOfLastClicked])[0];

    return allFields.map((currentField, index) => {
      const key = Object.keys(currentField)[0]
      const value = currentField[key]
      // Use a different type of TextField for Customer Information
      const isString = typeof(value) === 'string'

      return (
        <Grid key={index} item xs={12}>
          <TextField
            fullWidth
            label={key}
            name={key}
            type= {isString ? 'text' : 'number'}
            value={value || ''}
            onChange={isString ? handleChangeString : handleChange}
          />
        </Grid>
        )
      } 
    );
  };

  const handleSubmit = async () => {
    try {
      const response = await calculateBid(bid);
      setBidCalcSuccess(true);
      return response;
    } catch (error) {
      console.error('Error calculating bid: ', error);
      setBidCalcSuccess(false);
    }
    setOpen(true); // show success or failure message
    setConfirmationOpen(false)
  };

  return (
    <form>
      <Grid container spacing={2}>
        {fieldMaker()}
      </Grid>
      <Button
        type='button'
        variant='contained'
        color='primary'
        onClick={() => setConfirmationOpen(true)}
        sx={{width: 150, height: 50}}
      >
        Submit
      </Button>
      <Dialog open={confirmationOpen}>
            <DialogTitle>Confirm Submission</DialogTitle>
            <DialogContent>
            Are you sure you want to submit?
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
      <Snackbar open={open} autoHideDuration={1000} onClose={handleClose}>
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
