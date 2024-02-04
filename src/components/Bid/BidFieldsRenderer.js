import React from 'react';
import FormModule from './FormModule';
// @ts-ignore
import BidFieldsNavigator from './BidFieldsNavigator';
import { useState } from 'react';
import useBid from '../../states/useBid';

export default function BidFieldsRenderer() {
  const { bid } = useBid();
  const getButtonText = (i) => Object.keys(bid[i]);

  const [lastClicked, setLastClicked] = useState(getButtonText(0)[0]);

  const handleClick = (index) => {
    setLastClicked(getButtonText(index)[0]);
  };

  return (
    <div>
      <h1>Create Bid</h1>
      <BidFieldsNavigator
        onClick={handleClick}
        getButtonText={getButtonText}
      />

      {bid.map((item, index) => (
        <React.Fragment key={index}>
          {getButtonText(index)[0] === lastClicked && (
            <FormModule className='form-module' lastClicked={lastClicked} />
          )}
        </React.Fragment>
      ))}
    </div>
  );
}
