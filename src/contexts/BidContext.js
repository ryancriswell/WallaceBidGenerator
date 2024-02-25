import { createContext, useContext, useState } from 'react';

const BidContext = createContext();

export const useBid = () => useContext(BidContext);

export const BidProvider = ({ children }) => {
  const [bid, setBid] = useState(defaultBidState);
  const [completedSteps, setCompletedSteps] = useState([])
  return (
    <BidContext.Provider value={{ bid, setBid, completedSteps, setCompletedSteps }}>
      {children}
    </BidContext.Provider>
  );
};

export const defaultBidState = [
  {
    'Customer Information': [
      { Name: '' },
      { 'Phone Number': '' },
      { Email: '' },
      { Address: '' },
    ],
  },
  {
    'Building Dimensions': [
      { Length: 0 },
      { Width: 0 },
      { Height: 0 },
      { Overhang: 0 },
    ],
  },
  {
    'Post Count': [
      { '6x6x16': 0 },
      { '6x6x18': 0 },
      { '6x6x20': 0 },
      { '6x6x22': 0 },
      { '6x6x24': 0 },
      { '6x8x20': 0 },
      { '6x8x22': 0 },
      { '6x8x24': 0 },
    ],
  },
  {
    Misc: [
      { 'Roof Pitch': 0 },
      { 'Miles From Shop': 0 },
      { 'Pieces of Equipment Needed': 0 },
      { 'Difficulty Rating': 0 },
    ],
  },
  {
    'Truss and Purlin': [
      { 'Truss Quote': 0 },
      { 'Truss Bracing 2x4 LF': 0 },
      { '2x4 Edge Purlin Stiffener': 0 },
      { 'Purlin Spacing': 0 },
    ],
  },
  {
    'Overhead Doors': [
      { 'Door 1: Quantity': 0 },
      { 'Door 1: Width': 0 },
      { 'Door 1: Height': 0 },
      { 'Door 1: Cost (including install)': 0 },
      { 'Door 2: Quantity': 0 },
      { 'Door 2: Width': 0 },
      { 'Door 2: Height': 0 },
      { 'Door 2: Cost (including install)': 0 },
      { 'Door 3: Quantity': 0 },
      { 'Door 3: Width': 0 },
      { 'Door 3: Height': 0 },
      { 'Door 3: Cost (including install)': 0 },
    ],
  },
  {
    'Man Doors and Windows': [
      { 'Door 1: Quantity': 0 },
      { 'Door 1: Cost': 0 },
      { 'Door 2: Quantity': 0 },
      { 'Door 2: Cost': 0 },
      { 'Window 1: Quantity': 0 },
      { 'Window 1: Cost': 0 },
      { 'Window 2: Quantity': 0 },
      { 'Window 2: Cost': 0 },
    ],
  },
  {
    Labor: [
      { 'Set up: Number of Guys': 0 },
      { 'Set up: Number of Days': 0 },
      { 'Post Set: Number of Guys': 0 },
      { 'Post Set: Number of Days': 0 },
      { 'Truss Frame: Number of Guys': 0 },
      { 'Truss Frame: Number of Days': 0 },
      { 'Roof: Number of Guys': 0 },
      { 'Roof: Number of Days': 0 },
      { 'Wall Frame: Number of Guys': 0 },
      { 'Wall Frame: Number of Days': 0 },
      { 'Wall Sheets: Number of Guys': 0 },
      { 'Wall Sheets: Number of Days': 0 },
      { 'Trim: Number of Guys': 0 },
      { 'Trim: Number of Days': 0 },
      { 'Clean Up: Number of Guys': 0 },
      { 'Clean Up: Number of Days': 0 },
    ],
  },
  {
    Notes: [
      { Notes: '' }
    ]
  }
]


