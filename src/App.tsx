import Resume from './components/Resume';
import DownloadButton from './components/DownloadButton';

export default function App() {
  return (
    <main className="app-shell">
      <div className="toolbar">
        <DownloadButton />
      </div>

      <Resume />
    </main>
  );
}
