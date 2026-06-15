import Header from '../components/Header';
import MusicPlayer from '../components/MusicPlayer';

export default function MainLayout({ children }) {
  return (
    <div className="flex flex-col h-screen bg-dark">
      <Header />
      <main className="flex-1 overflow-y-auto">
        {children}
      </main>
      <MusicPlayer />
    </div>
  );
}
