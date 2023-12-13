import React from 'react';
import FormModule from './FormModule';
import BidFieldsNavigator from './BidFieldsNavigator';
import { useState } from 'react';

export default function BidFieldsRenderer(props) {
  const getButtonText = (i) => Object.keys(props.bid[i]);

  const [lastClicked, setLastClicked] = useState(getButtonText(0)[0]);

  const handleClick = (index) => {
    setLastClicked(getButtonText(index)[0]);
  };

  return (
    <div>
      <h1>Create Bid</h1>
      <BidFieldsNavigator
        onClick={handleClick}
        bid={props.bid}
        getButtonText={getButtonText}
      />

      {props.bid.map((item, index) => (
        <React.Fragment key={index}>
          {getButtonText(index)[0] === lastClicked && (
            <FormModule
              bid={props.bid}
              setBid={props.setBid}
              className='form-module'
              lastClicked={lastClicked}
            />
          )}
        </React.Fragment>
      ))}
    </div>
  );
}
