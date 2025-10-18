import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { User, LogIn, Users, UserCircle } from 'lucide-react';

const Home = () => {
  const { user, token } = useAuth();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="mx-auto mb-4 w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
            <User className="w-8 h-8 text-blue-600" />
          </div>
          <CardTitle className="text-2xl font-bold text-gray-900">
            Welcome to Delivery Partner Portal
          </CardTitle>
          <CardDescription className="text-gray-600">
            {token ? `Hello, ${user?.first_name || user?.username || 'User'}!` : 'Please login to access your dashboard'}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {token ? (
            <div className="space-y-3">
              <Button asChild className="w-full">
                <Link to="/profile" className="flex items-center justify-center gap-2">
                  <UserCircle className="w-4 h-4" />
                  View Profile
                </Link>
              </Button>
              <Button asChild variant="outline" className="w-full">
                <Link to="/partners" className="flex items-center justify-center gap-2">
                  <Users className="w-4 h-4" />
                  Delivery Partners
                </Link>
              </Button>
            </div>
          ) : (
            <Button asChild className="w-full">
              <Link to="/login" className="flex items-center justify-center gap-2">
                <LogIn className="w-4 h-4" />
                Go to Login
              </Link>
            </Button>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default Home;
