import React, { useState } from 'react';
import { TextField, Button, Grid, Typography, Box } from '@mui/material';

export default function MaterialCosts(props) {
  const [formValues, setFormValues] = useState({});

  const makeInput = (labelName) => (
    <Grid item xs={12} sm={6} md={4} lg={3} key={labelName}>
      <TextField
        fullWidth
        label={labelName}
        variant='outlined'
        type='number'
        name={labelName}
        value={formValues[labelName] || ''}
        onChange={(e) => handleInputChange(labelName, e.target.value)}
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

  const handleSubmit = () => {
    // Do something with formValues on submission
    console.log(formValues);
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

      <Button type='submit' variant='contained' color='primary'>
        Submit
      </Button>
    </Box>
  );
}
