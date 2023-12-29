import { Authenticator } from '@aws-amplify/ui-react';
import '@aws-amplify/ui-react/styles.css';

export default function MyAuthenticator() {
  <Authenticator>
    {({ signOut, user }) => (
      <div>
        <p>Welcome {user.email}</p>
        <button onClick={signOut}>Sign out</button>
      </div>
    )}
  </Authenticator>;
}
