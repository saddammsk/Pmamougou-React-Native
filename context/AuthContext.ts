import { useContext, createContext } from 'react';

type User = {
  name: string;
  email: string;
  id: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  country: string;
  gender: string;
  dob: string;
  isVerified: boolean;
};

type AuthContextType = {
  user: User | null;
};

const AuthContext = createContext<AuthContextType>({
  user: {
    name: 'John',
    phone: '+2348123456789',
    address: '123 Main St, Anytown, USA',
    city: 'Anytown',
    state: 'CA',
    zip: '12345',
    country: 'USA',
    gender: 'male',
    dob: '1990-01-01',
    isVerified: true,
    email: 'john.doe@example.com',
    id: '12345',
  },
});

export function useAuth() {
  return useContext(AuthContext);
}
