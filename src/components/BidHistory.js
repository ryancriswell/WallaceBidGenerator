import * as React from 'react';
import { DataGrid } from '@mui/x-data-grid';
import { list, downloadData } from 'aws-amplify/storage';
import { useEffect, useState } from 'react';
import { Box, Typography, Divider, Button } from '@mui/material';
import { Link } from 'react-router-dom';
import { useBid } from '../contexts/BidContext';
import { findVal, getCurrency } from '../utils/bidUtils';

export default function BidHistory() {
  const { setBid } = useBid()
  const [bidHistory, setBidHistory] = useState([])
  const [isFetchingData, setIsFetchingData] = useState(true)
  const [selectedBid, setSelectedBid] = useState()

  const columns = [
    { field: 'Customer Name', flex: 1 },
    { field: 'Email', flex: 1 },
    { field: 'Building Description', flex: 1 },
    { field: 'Total Bid Estimate', flex: 1 },
    { field: 'Date Created', flex: 1 },
    { field: 'Modified On', flex: 1 },
  ];


  function parseRowsFromBidFiles(bidFiles) {
    const rows = bidFiles.map((bidFile, index) => {
      const customerInfo = findVal(bidFile, "Customer Information")
      const bidInfo = findVal(bidFile, "Bid Information")
      const editDate = new Date(`${findVal(bidInfo, "Last Edit Date")}T${findVal(bidInfo, "Last Edit Time")}`)

      return {
        id: index,
        "Customer Name": findVal(customerInfo, "Name"),
        Email: findVal(customerInfo, "Email"),
        "Date Created": new Date(findVal(bidInfo, "Date Created")).toLocaleDateString("en-US"),
        "Modified On": `${editDate.toLocaleDateString()} ${editDate.toLocaleTimeString("en-US")}`,
        "Total Bid Estimate": getCurrency(findVal(bidInfo, "Total Bid Estimate")),
        "Building Description": findVal(bidInfo, "Building Description")
      }
    })
    return rows
  }

  async function fetchBidFileByName(fileName) {
    const downloaded = await downloadData({ key: fileName }).result
    return downloaded
  }

  useEffect(() => {
    // Get the list of file names in the folder then download the files by name
    async function fetchBidData() {
      setIsFetchingData(true)
      try {
        const bidItems = await list({
          prefix: 'bids/', options: {
            accessLevel: 'public',
          }
        })
        const bidFiles = await Promise.all(bidItems.items
          .filter(item => item.size !== 0)
          .map(async bidItem => {
            return await fetchBidFileByName(bidItem.key)
          }));
        setBidHistory(await Promise.all(
          bidFiles.map(async (bidFile) => {
            const bidObj = JSON.parse(await bidFile.body.text());
            return bidObj;
          }),
        ));

      } catch (error) {
        console.error("Error fetching bid data.", error)
      }
      setIsFetchingData(false)
    }
    fetchBidData();
  }, [])

  function handleDuplicateBid() {
    // Remove the calculated bid information
    let duplicatedBid = selectedBid.filter(module => {
      const key = Object.keys(module)[0]
      if (key === 'Bid Information') {
        return false;
      }
      return true;
    })
    // Clear the customer information
    duplicatedBid = duplicatedBid.map(module => {
      const key = Object.keys(module)[0]
      if (key === 'Customer Information') {
        const value = Object.values(module)[0]
        const cleared = value.map(field => {
          const fieldKey = Object.keys(field)[0]
          return { [fieldKey]: '' }
        })
        return { 'Customer Information': cleared }
      }
      return module
    })
    setBid(duplicatedBid)
  }

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant='h4' gutterBottom>
        Bid History
      </Typography>

      <Divider sx={{ marginBottom: 2 }} />

      <div style={{
        height: 600, width: '100%', marginTop: 5,
        marginLeft: { lg: 8 },
        marginRight: { lg: 8 },
      }}>
        <DataGrid
          loading={isFetchingData}
          rows={parseRowsFromBidFiles(bidHistory)}
          columns={columns}
          initialState={{
            pagination: {
              paginationModel: { page: 0, pageSize: 5 },
            },
          }}
          onRowSelectionModelChange={(selectedId) => {
            setSelectedBid(bidHistory[selectedId])
          }}

          pageSizeOptions={[5, 10]}
        />
        <Button component={Link} type='button'
          variant='contained'
          color='primary'
          to={"/new-bid"}
          onClick={() => setBid(selectedBid)}
          disabled={!selectedBid}
          sx={{ marginRight: 1, marginTop: 1 }}>
          Edit
        </Button>
        <Button component={Link} type='button'
          variant='contained'
          color='primary'
          to={"/new-bid"}
          onClick={handleDuplicateBid}
          disabled={!selectedBid}
          sx={{ marginRight: 1, marginTop: 1 }}>
          Duplicate
        </Button>
        <Button component={Link} type='button'
          variant='contained'
          color='primary'
          to={"/bid-summary"}
          onClick={() => setBid(selectedBid)}
          disabled={!selectedBid}
          sx={{ marginRight: 1, marginTop: 1 }}>
          View Summary
        </Button>
      </div>
    </Box>
  );
}