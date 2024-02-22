import * as React from 'react';
import { DataGrid } from '@mui/x-data-grid';
import { list, downloadData } from 'aws-amplify/storage';
import { useEffect, useState } from 'react';
import { CircularProgress, Box, Typography, Divider } from '@mui/material';

export default function BidHistory() {
  const [bidHistory, setBidHistory] = useState([])
  const [isFetchingData, setIsFetchingData] = useState(true)
  const columns = [
    { field: 'Customer Name', flex: 1 },
    { field: 'Email', flex: 1 },
    { field: 'Total Bid Estimate', flex: 1 },
    { field: 'Date Created', flex: 1 },
    { field: 'Modified On', flex: 1 },
  ];

  // For an array of json objects, find the value with the matching key
  function findVal(array, key) {
    const foundObj = array.find(obj => Object.keys(obj)[0] === key);
    return foundObj ? foundObj[key] : null;
  };

  function parseRowsFromBidFiles(bidFiles) {
    const rows = bidFiles.map((bidFile, index) => {
      console.log("bidFile", bidFile)
      const customerInfo = findVal(bidFile, "Customer Information")
      const lastEdited = findVal(bidFile, "Last Edited")
      const editDate = new Date(`${findVal(lastEdited, "Date")}T${findVal(lastEdited, "Time")}`)

      const USDollar = new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
      });
      return {
        id: index,
        "Customer Name": findVal(customerInfo, "Name"),
        Email: findVal(customerInfo, "Email"),
        "Date Created": new Date(findVal(bidFile, "Date Created")).toLocaleDateString("en-US"),
        "Modified On": `${editDate.toLocaleDateString()} ${editDate.toLocaleTimeString("en-US")}`,
        "Total Bid Estimate": USDollar.format(findVal(bidFile, "Total Bid Estimate"))
      }
    })
    console.log(rows)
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
            bidObj.push({ "File Name": bidFile.key })
            console.log("bidObj:", bidObj);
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

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant='h4' gutterBottom>
        Bid History
      </Typography>

      <Divider sx={{ marginBottom: 2 }} />

      <div style={{ height: 600, width: '100%' }}>
        {isFetchingData && <CircularProgress />}
        {!isFetchingData && (
          <DataGrid
            sx={{
              marginTop: 5,
              marginLeft: { md: 5, lg: 10 },
              marginRight: { md: 5, lg: 10 },
            }}
            rows={parseRowsFromBidFiles(bidHistory)}
            columns={columns}
            initialState={{
              pagination: {
                paginationModel: { page: 0, pageSize: 5 },
              },
            }}
            pageSizeOptions={[5, 10]}
          />
        )}
      </div>
    </Box>
  );
}