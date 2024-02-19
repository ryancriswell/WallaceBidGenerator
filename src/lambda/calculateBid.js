import { post } from 'aws-amplify/api';

async function calculateBid(bid) {
  console.log(bid);
  console.log(JSON.stringify(bid));
  try {
    const lambdaResponse = post({
      apiName: 'calculateBid',
      path: '/calculateBid',
      options: { body: bid },
    }).response;

    console.log(
      'Lambda function response:',
      (await lambdaResponse).body.text()
    );

  } catch (error) {
    console.error('Error invoking Lambda function:', error);
  }
}

export default calculateBid;
