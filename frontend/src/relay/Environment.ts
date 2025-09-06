import { Environment, Network, RecordSource, Store } from 'relay-runtime';

function fetchGraphQL(text: string | null, variables?: any) {
  return fetch('http://localhost:5000/graphql', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ query: text, variables })
  }).then(response => response.json());
}

export default new Environment({ network: Network.create(fetchGraphQL as any), store: new Store(new RecordSource()) });