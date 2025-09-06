import { ApolloClient, InMemoryCache, HttpLink } from '@apollo/client';

const client = new ApolloClient({
  link: new HttpLink({uri: import.meta.env.VITE_GRAPHQL_URL}), // your backend GraphQL URL
  cache: new InMemoryCache(),
});

export default client;
