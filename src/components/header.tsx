import { CodeXml } from 'lucide-react';
import { UserNav } from './user-nav';
import { auth } from '@/app/lib/firebase';
import { useAuthState } from 'react-firebase-hooks/auth';

export function Header() {
  const [user] = useAuthState(auth);

  return (
    <header className="border-b">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-2">
            <CodeXml className="h-7 w-7 text-primary" />
            <h1 className="text-2xl font-semibold tracking-tight font-headline">
              Coders help
            </h1>
          </div>
          {user && <UserNav />}
        </div>
      </div>
    </header>
  );
}
