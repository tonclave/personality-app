import { useState, useEffect } from 'react';
import { RoastForm } from './components/RoastForm';
import { RoastCard } from './components/RoastCard';
import { ShareCard } from './components/ShareCard';
import { getRoast } from './utils/roastTemplates';
import { saveRoast, getStoredRoast, clearStoredRoast, StoredRoast } from './utils/storage';
import { Button } from './components/ui/button';
import { RotateCcw } from 'lucide-react';

type AppState = 'form' | 'result' | 'share';

function App() {
  const [appState, setAppState] = useState<AppState>('form');
  const [name, setName] = useState('Dude');
  const [keyword, setKeyword] = useState('');
  const [roast, setRoast] = useState<StoredRoast['roast'] | null>(null);
  const [isFriend, setIsFriend] = useState(false);
  const [isSoundEnabled, setIsSoundEnabled] = useState(true);

  // Check for stored roast on mount
  useEffect(() => {
    const stored = getStoredRoast();
    if (stored) {
      setName(stored.name);
      setKeyword(stored.keyword);
      setRoast(stored.roast);
      setIsFriend(stored.isFriend);
      setAppState('result');
    }
  }, []);

  const handleRoastSubmit = (submittedName: string, submittedKeyword: string, submittedIsFriend: boolean) => {
    const generatedRoast = getRoast(submittedName, submittedKeyword);
    
    setName(submittedName);
    setKeyword(submittedKeyword);
    setRoast(generatedRoast);
    setIsFriend(submittedIsFriend);
    
    // Save to localStorage
    saveRoast({
      name: submittedName,
      keyword: submittedKeyword,
      roast: generatedRoast,
      timestamp: Date.now(),
      isFriend: submittedIsFriend
    });
    
    setAppState('result');
  };

  const handleRoastAgain = () => {
    setAppState('form');
    setKeyword('');
  };

  const handleShare = () => {
    setAppState('share');
  };

  const handleCloseShare = () => {
    setAppState('result');
  };

  const handleStartFresh = () => {
    clearStoredRoast();
    setName('Dude');
    setKeyword('');
    setRoast(null);
    setIsFriend(false);
    setAppState('form');
  };

  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        {appState === 'form' && (
          <div className="space-y-8">
            <RoastForm
              onSubmit={handleRoastSubmit}
              isSoundEnabled={isSoundEnabled}
              onToggleSound={() => setIsSoundEnabled(!isSoundEnabled)}
            />
            
            {roast && (
              <div className="text-center">
                <Button
                  variant="ghost"
                  onClick={handleStartFresh}
                  className="text-slate-500 hover:text-slate-700"
                >
                  <RotateCcw className="w-4 h-4 mr-2" />
                  Start Fresh
                </Button>
              </div>
            )}
          </div>
        )}

        {appState === 'result' && roast && (
          <RoastCard
            name={name}
            roast={roast}
            onRoastAgain={handleRoastAgain}
            onShare={handleShare}
            isFriend={isFriend}
          />
        )}

        {appState === 'share' && roast && (
          <ShareCard
            name={name}
            oneLiner={roast.oneLiner}
            onClose={handleCloseShare}
          />
        )}
      </div>

      {/* Footer */}
      <footer className="text-center mt-12 text-sm text-slate-400">
        <p>RoastMe.app — We didn't say it. The app did.</p>
      </footer>
    </div>
  );
}

export default App;