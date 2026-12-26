import { createContext, use, useState, type ReactNode } from 'react';

export type User = { name: string; email: string; phone: string };

type Session = {
  signedIn: boolean;
  onboarded: boolean;
  user: User;
  address: string;
  finishOnboarding: () => void;
  signIn: () => void;
  signOut: () => void;
  updateUser: (changes: Partial<User>) => void;
  setAddress: (address: string) => void;
};

const SessionContext = createContext<Session | null>(null);

/** In-memory session: there is no backend yet, so any credentials are accepted. */
export function SessionProvider({ children }: { children: ReactNode }) {
  const [signedIn, setSignedIn] = useState(false);
  const [onboarded, setOnboarded] = useState(false);
  const [address, setAddress] = useState('1014 Prospect Vall');
  const [user, setUser] = useState<User>({
    name: 'Philippe Troussier',
    email: 'troussier@example.com',
    phone: '(+1) 202 555 0132',
  });

  return (
    <SessionContext
      value={{
        signedIn,
        onboarded,
        user,
        address,
        finishOnboarding: () => setOnboarded(true),
        signIn: () => {
          setOnboarded(true);
          setSignedIn(true);
        },
        signOut: () => setSignedIn(false),
        updateUser: (changes) => setUser((current) => ({ ...current, ...changes })),
        setAddress,
      }}>
      {children}
    </SessionContext>
  );
}

export function useSession() {
  const session = use(SessionContext);
  if (!session) throw new Error('useSession must be used inside SessionProvider');
  return session;
}
