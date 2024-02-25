import { Box, Typography, Divider, Button } from "@mui/material"
import { useBid } from "../contexts/BidContext"
import { findVal, getCurrency } from "../utils/bidUtils"

export function BidSummary() {
  const { bid } = useBid()
  const customerInformation = findVal(bid, "Customer Information")
  const bidInformation = findVal(bid, "Bid Information")
  const notes = findVal(bid, "Notes")


  const subTotals = bidInformation?.filter(field => {
    const key = Object.keys(field)[0]
    if (key.includes("Subtotal") || key === 'Total Bid Estimate') {
      return true
    }
    return false
  }).sort(compareModules)


  // Used to sort the subtotals array and put "Total Bid Estimate" at the bottom
  function compareModules(a, b) {
    const aKey = Object.keys(a)[0]
    const bKey = Object.keys(b)[0]
    const aVal = aKey.includes('Total Bid Estimate') ? 1 : 0
    const bVal = bKey.includes('Total Bid Estimate') ? 1 : 0
    return aVal - bVal

  }

  // checks that the array of objects contains at least 1 object with a truthy value
  function containsSomeValues(module) {
    if (!module) return false

    let hasValues = false;
    for (const field of module) {
      const value = Object.values(field)[0];
      if (value) {
        hasValues = true;
      }
    }

    return hasValues
  }

  function displayList(moduleName, module) {
    const listItems = module?.map((field) => {
      const key = Object.keys(field)[0];
      const value = Object.values(field)[0];
      if (!value) return null;
      return (
        <li key={key} style={{ margin: 10 }}>
          <b>{key}:</b> {Number.isNaN(Number(value)) ? value : getCurrency(value)}
        </li>
      );
    });

    return containsSomeValues(module) && (
      <div style={{ paddingBottom: 5 }}>
        <h3>{moduleName}</h3>
        <ul>
          {listItems}
        </ul>
      </div>
    )
  }

  function displayNotes() {
    const note = Object.values(notes[0])[0]
    return containsSomeValues(notes) && <div>
      <h3>Notes</h3>
      <ul>
        <p>{note}</p>
      </ul>

    </div>
  }

  const displayingSummary = containsSomeValues(customerInformation)
    || containsSomeValues(subTotals) || containsSomeValues(notes)

  return <Box sx={{ p: 3 }}>
    <Typography variant='h4' gutterBottom>
      Bid Summary
    </Typography>

    <Divider sx={{ marginBottom: 2 }} />

    {displayList('Customer Information', customerInformation)}
    {displayList('Subtotals', subTotals)}
    {displayNotes()}

    {displayingSummary ?
      <div className="no-print">
        <Button variant='contained' color='primary' sx={{ marginTop: 2 }}>
          Print
        </Button>
      </div>
      : <h2>No Bid Selected</h2>
    }

  </Box >
}