import { Header } from '@/components/header';
import { CodeLingoClient } from '@/components/codelingo-client';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 flex flex-col">
        <CodeLingoClient />
      </main>
    </div>
  );
}
