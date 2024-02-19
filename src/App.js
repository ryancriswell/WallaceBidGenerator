import Navbar from './components/Navbar';
import BidFieldsRenderer from './components/Bid/BidFieldsRenderer';
import Home from './components/Home';
import MaterialCosts from './components/MaterialCosts';
import { Routes, Route } from 'react-router-dom';
import SignIn from './components/Authentication/SignIn';
import '@aws-amplify/ui-react/styles.css';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import BidHistory from './components/BidHistory';

function App() {
  const { isLoggedIn } = useAuth();

  return (
    <AuthProvider>
      {isLoggedIn ? (
        <>
          <Navbar />
          <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/material-costs' element={<MaterialCosts />} />
            <Route
              path='/new-bid'
              element={<BidFieldsRenderer/>}
            />
            <Route path='/bid-history' element={<BidHistory />} />

          </Routes>
        </>
      ) : (
        <SignIn />
      )}
    </AuthProvider>
  );
}

export default App;
