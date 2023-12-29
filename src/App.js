import Navbar from './components/Navbar';
import BidFieldsRenderer from './components/BidFieldsRenderer';
import Home from './components/Home';
import MaterialCosts from './components/MaterialCosts';
import { Routes, Route } from 'react-router-dom';
import SignIn from './components/Authentication/SignIn';
import '@aws-amplify/ui-react/styles.css';
import { Amplify } from 'aws-amplify';
import config from './aws-config';
import { CookieStorage } from 'aws-amplify/utils';
import { cognitoUserPoolsTokenProvider } from 'aws-amplify/auth/cognito';
import useBid from './states/useBid';
import { AuthProvider, useAuth } from './contexts/AuthContext';

Amplify.configure(config);
cognitoUserPoolsTokenProvider.setKeyValueStorage(new CookieStorage());

function App() {
  const { bid, setBid } = useBid();
  const { isLoggedIn, setIsLoggedIn } = useAuth();

  return (
    <AuthProvider>
      {isLoggedIn ? (
        <>
          <Navbar />
          <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/material-costs' element={<MaterialCosts />} />
            <Route
              path='/bid'
              element={<BidFieldsRenderer bid={bid} setBid={setBid} />}
            />
          </Routes>
        </>
      ) : (
        <SignIn />
      )}
    </AuthProvider>
  );
}

export default App;
