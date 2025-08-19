import { useState } from 'react';
import { generateClient } from 'aws-amplify/api';
import { getUser, createUser, updateUser, deleteUser } from './graphql';

const client = generateClient(); // usa la config de Amplify.configure

export default function App() {
  const [out, setOut] = useState<any>(null);

  const doGet = async () => {
    const id = (document.getElementById('id') as HTMLInputElement).value;
const res = await client.graphql<any>({ query: getUser, variables: { id } });
    setOut(res.data.getUser);
  };

  const doCreate = async () => {
    const name = (document.getElementById('name') as HTMLInputElement).value;
    const email = (document.getElementById('email') as HTMLInputElement).value;
    const res = await client.graphql<any>({ query: createUser, variables: { name, email } });
    setOut(res.data.createUser);
  };

  const doUpdate = async () => {
    const id = (document.getElementById('id') as HTMLInputElement).value;
    const name = (document.getElementById('name') as HTMLInputElement).value || undefined;
    const email = (document.getElementById('email') as HTMLInputElement).value || undefined;
    const res = await client.graphql<any>({ query: updateUser, variables: { input: { id, name, email } } });
    setOut(res.data.updateUser);
  };

  const doDelete = async () => {
    const id = (document.getElementById('id') as HTMLInputElement).value;
    const res = await client.graphql<any>({ query: deleteUser, variables: { id } });
    setOut(res.data.deleteUser);
  };

  return (
    <div style={{ padding: 24, fontFamily: 'sans-serif' }}>
      <h2>Amplify + AppSync + RDS</h2>

      <div style={{ display: 'grid', gap: 8, maxWidth: 480 }}>
        <input id="id" placeholder="id" />
        <input id="name" placeholder="name" />
        <input id="email" placeholder="email" />
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <button onClick={doGet}>getUser</button>
          <button onClick={doCreate}>createUser</button>
          <button onClick={doUpdate}>updateUser</button>
          <button onClick={doDelete}>deleteUser</button>
        </div>
      </div>

      <pre>{JSON.stringify(out, null, 2)}</pre>
    </div>
  );
}
