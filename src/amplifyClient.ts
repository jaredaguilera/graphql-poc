import { Amplify } from 'aws-amplify';

Amplify.configure({
  API: {
    GraphQL: {
      endpoint: 'https://t26qcxtqq5czxkirh5pztjvd2u.appsync-api.us-east-1.amazonaws.com/graphql',
      region: 'us-east-1',
      defaultAuthMode: 'apiKey',
      apiKey: 'da2-n2xri5bsgrel3lywsjiwuhlvca'
    }
  }
});