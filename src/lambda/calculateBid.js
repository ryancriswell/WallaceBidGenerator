import { post } from 'aws-amplify/api';

async function calculateBid(bid) {
  console.log(bid);
  console.log(JSON.stringify(bid));
  try {
    // Replace 'yourFunctionName' with the actual name of your Lambda function
    const lambdaResponse = post({
      apiName: 'calculateBid',
      path: '/calculateBid',
      options: { body: bid },
    }).response;

    // Handle the response from the Lambda function
    console.log(
      'Lambda function response:',
      (await lambdaResponse).body.text()
    );

    // Do something with the response data here
  } catch (error) {
    console.error('Error invoking Lambda function:', error);
  }
}

export default calculateBid;
