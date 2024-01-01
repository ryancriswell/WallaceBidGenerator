const config = {
  Auth: {
    Cognito: {
      //  Amazon Cognito User Pool ID
      userPoolId: 'us-west-2_Lqzyj6fji',
      // OPTIONAL - Amazon Cognito Web Client ID (26-char alphanumeric string)
      userPoolClientId: '5boktffsbp6i4sat63kijtcmqm',
      // REQUIRED only for Federated Authentication - Amazon Cognito Identity Pool ID
      identityPoolId: 'us-west-2:853a8852-bde0-4181-80b9-665ac07da2e6',
      // OPTIONAL - This is used when autoSignIn is enabled for Auth.signUp
      // 'code' is used for Auth.confirmSignUp, 'link' is used for email link verification
      signUpVerificationMethod: 'code', // 'code' | 'link'
    },
  },
  Storage: {
    S3: {
      bucket: 'wallace-bid-calc-storage50850-staging', // Replace with your actual bucket name
      region: 'us-west-2', // Replace with your AWS region
    },
  },
  API: {
    REST: {
      calculateBid: {
        endpoint:
          'https://i6xh984ymi.execute-api.us-west-2.amazonaws.com/staging', // Replace with your API endpoint
        region: 'us-west-2',
      },
    },
  },
};

export default config;
