import FormModule from './FormModule';
import BidFieldsNavigator from './BidFieldsNavigator';
import { useEffect, useState } from 'react';
import { useBid } from '../../contexts/BidContext';
import { Typography, Divider, Box } from '@mui/material'

export default function BidFieldsRenderer() {
  const { bid, setCompletedSteps } = useBid();
  const getKey = (i) => Object.keys(bid[i])[0];

  const [lastClicked, setLastClicked] = useState(getKey(0));

  useEffect(() => {
    updateStepsCompleted();
  }, [])

  function updateStepsCompleted() {
    const completedSteps = bid.map((module, index) => {
      const key = Object.keys(module)[0];
      const isCompleted = module[key].every(module => {
        const value = Object.values(module)[0]
        return value !== "" && value !== 0 && value !== null;
      })
      return isCompleted ? index : -1
    }).filter((index) => index > -1)
    setCompletedSteps(completedSteps)
  }

  function handleClick(index) {
    updateStepsCompleted()
    setLastClicked(getKey(index));
  };


  return (
    <Box sx={{ p: 3 }}>
      <Typography variant='h4' gutterBottom>
        Create Bid
      </Typography>

      <Divider sx={{ marginBottom: 4 }} />

      <BidFieldsNavigator
        handleClick={handleClick}
        lastClicked={lastClicked}
      />

      {bid.map((item, index) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: <explanation>
        <div key={index}>
          {getKey(index) === lastClicked &&
            <>
              <Typography variant="h5" gutterBottom sx={{ paddingBottom: 2 }}>
                {lastClicked}
              </Typography>
              <FormModule className='form-module' lastClicked={lastClicked} />
            </>
          }
        </div>
      ))}
    </Box>
  );
}
