import Navbar from './components/Navbar';
import BidFieldsRenderer from './components/Bid/BidFieldsRenderer';
import Home from './components/Home';
import MaterialCosts from './components/MaterialCosts';
import { Routes, Route } from 'react-router-dom';
import SignIn from './components/Authentication/SignIn';
import '@aws-amplify/ui-react/styles.css';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import BidHistory from './components/BidHistory';
import { BidProvider } from './contexts/BidContext';
import { BidSummary } from './components/BidSummary';
import { createTheme, ThemeProvider } from '@mui/material/styles';


function App() {
  const { isLoggedIn } = useAuth();

  const theme = createTheme({
    palette: {
      primary: { main: "#cb252e" },
    }
  });


  return (
    <AuthProvider>
      <ThemeProvider theme={theme}>
        <BidProvider>
          {isLoggedIn ? (
            <>
              <Navbar />
              <Routes>
                <Route path='/' element={<Home />} />
                <Route path='/material-costs' element={<MaterialCosts />} />
                <Route
                  path='/new-bid'
                  element={<BidFieldsRenderer />}
                />
                <Route path='/bid-history' element={<BidHistory />} />
                <Route path='/bid-summary' element={<BidSummary />} />
              </Routes>
            </>
          ) : (
            <SignIn />
          )}
        </BidProvider>
      </ThemeProvider>
    </AuthProvider>
  );
}

export default App;
