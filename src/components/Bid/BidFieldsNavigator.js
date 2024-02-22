import { Stepper, Step, StepButton, Box } from '@mui/material';
import { useBid } from '../../contexts/BidContext';
import { getIndexOfLastClicked } from './FormModule';

export default function BidFieldsNavigator({ lastClicked, handleClick }) {
  const { bid, completedSteps } = useBid();
  const steps = bid.map(item => Object.keys(item));
  const activeStep = getIndexOfLastClicked(bid, lastClicked)

  function getHoverColor(index) {
    if (completedSteps.includes(index)) return "darkgreen"
    if (activeStep === index) return "blue"
    return "gray"
  }

  function getColor(index) {
    console.log(index, completedSteps)
    if (completedSteps.includes(index)) return "green"
    if (activeStep === index) return ""
    return "lightgray"
  }
  return (
    <Box>
      <Stepper nonLinear activeStep={activeStep} alternativeLabel sx={{ paddingBottom: 5, paddingTop: 1 }}>
        {steps.map((label, index) => (
          <Step key={label}>
            <StepButton onClick={() => handleClick(index)} completed={completedSteps.includes(index).toString()}
              sx={{
                // Target the circle element specifically
                '& .MuiStepIcon-root': {
                  color: getColor(index),
                },
                // If you want to include hover effects:
                '&:hover .MuiStepIcon-root': {
                  color: getHoverColor(index), // Example hover color effect on the circle
                }
              }}
            >
              {label}
            </StepButton>
          </Step>
        ))}
      </Stepper>
    </Box>
  );
}