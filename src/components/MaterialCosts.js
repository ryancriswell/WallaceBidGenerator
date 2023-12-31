import React, { useEffect, useState } from 'react';
import {
  TextField,
  Button,
  Grid,
  Typography,
  Box,
  Snackbar,
  Alert,
} from '@mui/material';
import { uploadData, downloadData } from 'aws-amplify/storage';

export default function MaterialCosts(props) {
  const [open, setOpen] = useState(false);
  const [uploadSuccessful, setUploadSuccessful] = useState(false);
  const [formValues, setFormValues] = useState({});

  const makeInput = (labelName) => (
    <Grid item xs={12} sm={6} md={4} lg={3} key={labelName}>
      <TextField
        fullWidth
        label={labelName}
        variant='outlined'
        required={true}
        type='number'
        name={labelName}
        value={formValues[labelName] || ''}
        inputProps={{
          step: '0.01', // Set the step to 0.01 to allow only up to 2 numbers past the decimal point
        }}
        onChange={(e) => {
          handleInputChange(labelName, e.target.value);
        }}
        onBlur={(e) => {
          handleBlur(labelName, e.target.value);
        }}
        sx={{ mb: 2 }}
      />
    </Grid>
  );

  const foundationLabels = [
    'Gravel/Punch Pads',
    'Concrete (polished)',
    'Concrete (broom)',
  ];

  const framingLabels = [
    '6x6x16',
    '6x6x18',
    '6x6x20',
    '6x6x22',
    '6x6x24',
    '6x8x20',
    '6x8x22',
    '6x8x24',
    '2x6 (10-16) per LF cost',
    '2x6x20 per LF cost',
    '2x4 (10-16) per LF cost',
    'Edge Purlins: 2x12',
    'Overhead Door Framing: 2x8',
    'Pressure Treat Plate',
    'Soffit per LF (w/paint & caulk)',
  ];

  const exteriorLabels = [
    'Field Metal (wall/roof)',
    'Ridge Trim',
    'Bottom Eve Trim',
    'Top Eve Trim',
    'Gable Trim',
    'Door Jamb Trim',
    'Outer Corner Trim',
    'Man Door Cost',
    'Window Cost 4x3',
  ];

  const insulationLabels = ['R7 Insulated Blanket'];

  const laborLabels = ['Labor Rate (per person per day)'];

  const handleInputChange = (labelName, value) => {
    setFormValues({ ...formValues, [labelName]: value });
  };

  // Append .00 decimal to represent currency format
  const handleBlur = (labelName, value) => {
    if (!isNaN(value)) {
      const formattedValue = parseFloat(value).toFixed(2);
      setFormValues({ ...formValues, [labelName]: formattedValue });
    }
  };

  // Save material costs in s3
  const handleSubmit = async () => {
    try {
      const result = await uploadData({
        key: 'material_costs',
        data: JSON.stringify(formValues),
      }).result;
      console.log('Key from Response: ', result.key);
      setUploadSuccessful(true);
    } catch (error) {
      console.error('Error : ', error);
      setUploadSuccessful(false);
    }
    setOpen(true); // show success or failure message
  };

  // Get current material_costs from s3 and set initial state on component mount
  useEffect(() => {
    const fetchData = async () => {
      try {
        const downloadResult = await downloadData({ key: 'material_costs' })
          .result;
        const text = await downloadResult.body.text();
        const jsonResult = JSON.parse(text);
        setFormValues(jsonResult);
      } catch (error) {
        console.error('Error : ', error);
      }
    };

    fetchData();
  }, []);

  // close the snackbar / success alert
  const handleClose = (event, reason) => {
    if (reason !== 'clickaway') {
      return;
    }

    setOpen(false);
  };

  return (
    <Box component='form' sx={{ p: 3 }} onSubmit={handleSubmit}>
      <Typography variant='h4' gutterBottom>
        Material Costs
      </Typography>

      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12}>
          <Typography variant='h6' gutterBottom>
            Foundation
          </Typography>
        </Grid>
        {foundationLabels.map((label) => makeInput(label))}
      </Grid>

      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12}>
          <Typography variant='h6' gutterBottom>
            Framing
          </Typography>
        </Grid>
        {framingLabels.map((label) => makeInput(label))}
      </Grid>

      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12}>
          <Typography variant='h6' gutterBottom>
            Exterior
          </Typography>
        </Grid>
        {exteriorLabels.map((label) => makeInput(label))}
      </Grid>

      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12}>
          <Typography variant='h6' gutterBottom>
            Insulation
          </Typography>
        </Grid>
        {insulationLabels.map((label) => makeInput(label))}
      </Grid>

      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12}>
          <Typography variant='h6' gutterBottom>
            Labor
          </Typography>
        </Grid>
        {laborLabels.map((label) => makeInput(label))}
      </Grid>

      <Button
        type='button'
        variant='contained'
        color='primary'
        onClick={handleSubmit}
      >
        Submit
      </Button>
      <Snackbar open={open} autoHideDuration={600} onClose={handleClose}>
        {uploadSuccessful ? (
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
    </Box>
  );
}
