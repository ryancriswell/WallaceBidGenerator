import { signOut } from 'aws-amplify/auth';
import { Button } from '@aws-amplify/ui-react';
import { useAuth } from '../../contexts/AuthContext';

export default function SignOutButton() {
  const { isLoggedIn, setIsLoggedIn } = useAuth();

  const handleSignOut = async (e) => {
    e.preventDefault();
    try {
      await signOut();
      setIsLoggedIn(false);
    } catch (error) {
      console.error("Error signing out user: ", error);
    }
    window.location.reload();
  };

  return (
    <div>
      <Button variant='contained' onClick={handleSignOut}>
        Sign Out
      </Button>
    </div>
  );
}
