import * as React from 'react';
import { DataGrid } from '@mui/x-data-grid';
import { list, downloadData } from 'aws-amplify/storage';
import { useEffect, useState } from 'react';
import { CircularProgress } from '@mui/material';

export default function BidHistory() {
    const [bidHistory, setBidHistory] = useState([])
    const [isFetchingData, setIsFetchingData] = useState(true)

    const columns = [
        { field: 'Customer Name', flex: 1 },
        { field: 'Email', flex: 1 },
        { field: 'Date Created', flex: 1 },
        { field: 'Total Bid Estimate', type: 'number', flex: 1}
      //   {
      //     field: 'age',
      //     headerName: 'Age',
      //     type: 'number',
      //     width: 90,
      //   },
      //   {
      //     field: 'fullName',
      //     headerName: 'Full name',
      //     description: 'This column has a value getter and is not sortable.',
      //     sortable: false,
      //     width: 160,
      //     valueGetter: (params) =>
      //       `${params.row.firstName || ''} ${params.row.lastName || ''}`,
      //   },
      ];
      
      async function fetchBidFileByName(fileName){
          return (await downloadData({ key: fileName}).result).body.text()
      }
      
      // For an array of json objects, find the value with the matching key
      function findVal(array, key) {
          const foundObj = array.find(obj => Object.keys(obj)[0] === key);
          return foundObj ? foundObj[key] : null; 
      };
      
      function parseRowsFromBidFiles(bidFiles){
          const rows = bidFiles.map((bidFile, index) => {
              const customerInfo = findVal(bidFile, "Customer Information")
              const USDollar = new Intl.NumberFormat('en-US', {
                style: 'currency',
                currency: 'USD',
            });
              return {
                "id": index,
                  "Customer Name": findVal(customerInfo, "Name"),
                  "Email": findVal(customerInfo, "Email"),
                  "Date Created": findVal(bidFile, "DateCreated"),
                  "Total Bid Estimate": USDollar.format(findVal(bidFile, "Total Bid Estimate"))
              }
          })
          return rows
      }

    useEffect(() => {
        // Get the list of file names in the folder then download the files by name
        async function fetchBidData(){
            setIsFetchingData(true)
            try {
                const bidItems = await list({ prefix: 'bids/', options: {
                    accessLevel: 'public',
                }})
                const bidFiles = await Promise.all(bidItems.items
                    .filter(item => item.size !== 0)
                    .map(async bidItem => {
                        return await fetchBidFileByName(bidItem.key)
                }));
                setBidHistory(bidFiles.map(bidFile => JSON.parse(bidFile))); 

            } catch (error) {
                console.error("Error fetching bid data.", error)
            }
            setIsFetchingData(false)
        }
        fetchBidData();
    }, [])

    return (
        <div style={{ height: 400, width: '100%' }}>
            {isFetchingData && <CircularProgress/>}
            {!isFetchingData && (
                <DataGrid
                sx={{marginLeft: 10, marginRight: 10, marginTop: 5}}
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
    );
}