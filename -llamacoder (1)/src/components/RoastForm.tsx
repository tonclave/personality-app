import { useState } from 'react';
import { Input } from '../components/ui/input';
import { Button } from '../components/ui/button';
import { Label } from '../components/ui/label';
import { RadioGroup, RadioGroupItem } from '../components/ui/radio-group';
import { Flame, User, Users } from 'lucide-react';

interface RoastFormProps {
  onSubmit: (name: string, keyword: string, isFriend: boolean) => void;
  isSoundEnabled: boolean;
  onToggleSound: () => void;
}

export function RoastForm({ onSubmit, isSoundEnabled, onToggleSound }: RoastFormProps) {
  const [name, setName] = useState('Dude');
  const [keyword, setKeyword] = useState('');
  const [isFriend, setIsFriend] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!keyword.trim()) return;
    
    setIsSubmitting(true);
    
    // Play sizzle sound if enabled
    if (isSoundEnabled) {
      playSizzleSound();
    }
    
    setTimeout(() => {
      onSubmit(name.trim() || 'Dude', keyword.trim(), isFriend);
      setIsSubmitting(false);
    }, 300);
  };

  const playSizzleSound = () => {
    try {
      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();
      
      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);
      
      oscillator.frequency.setValueAtTime(200, audioContext.currentTime);
      oscillator.frequency.exponentialRampToValueAtTime(100, audioContext.currentTime + 0.1);
      oscillator.frequency.exponentialRampToValueAtTime(50, audioContext.currentTime + 0.3);
      
      gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
      
      oscillator.start(audioContext.currentTime);
      oscillator.stop(audioContext.currentTime + 0.3);
    } catch (e) {
      console.warn('Audio not supported');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-md mx-auto space-y-6">
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-red-500 rounded-full mb-4">
          <Flame className="w-8 h-8 text-white" />
        </div>
        <h1 className="text-4xl font-bold text-slate-900 mb-2">RoastMe</h1>
        <p className="text-slate-600">The truth hurts, but it's also hilarious</p>
      </div>

      <div className="space-y-4">
        <div>
          <Label htmlFor="target" className="text-slate-700 font-medium">
            Who are we roasting?
          </Label>
          <RadioGroup
            value={isFriend ? 'friend' : 'self'}
            onValueChange={(value) => setIsFriend(value === 'friend')}
            className="flex gap-4 mt-2"
          >
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="self" id="self" />
              <Label htmlFor="self" className="flex items-center gap-2 cursor-pointer">
                <User className="w-4 h-4" />
                Me
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="friend" id="friend" />
              <Label htmlFor="friend" className="flex items-center gap-2 cursor-pointer">
                <Users className="w-4 h-4" />
                A friend
              </Label>
            </div>
          </RadioGroup>
        </div>

        <div>
          <Label htmlFor="name" className="text-slate-700 font-medium">
            {isFriend ? "Their Name" : "Your Name"}
          </Label>
          <Input
            id="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={isFriend ? "Enter their name" : "Enter your name"}
            className="mt-2 h-12 text-lg"
          />
        </div>

        <div>
          <Label htmlFor="keyword" className="text-slate-700 font-medium">
            Describe {isFriend ? "them" : "yourself"} in one word
          </Label>
          <Input
            id="keyword"
            type="text"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            placeholder="e.g., lazy, overthinker, snack hoarder..."
            className="mt-2 h-12 text-lg"
            required
          />
          <p className="text-sm text-slate-500 mt-2">
            Try: lazy, overthinker, procrastinator, introvert, extrovert, perfectionist, chaotic, ambitious, sensitive, sarcastic, adventurous, organized, creative, competitive, snack
          </p>
        </div>

        {isFriend && (
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
            <p className="text-amber-800 text-sm">
              🔥 They asked for this. Probably.
            </p>
          </div>
        )}
      </div>

      <div className="flex items-center justify-between pt-4">
        <button
          type="button"
          onClick={onToggleSound}
          className="text-sm text-slate-500 hover:text-slate-700 flex items-center gap-2"
        >
          {isSoundEnabled ? '🔊 Sound On' : '🔇 Sound Off'}
        </button>
        
        <Button
          type="submit"
          disabled={!keyword.trim() || isSubmitting}
          className="bg-red-500 hover:bg-red-600 text-white h-12 px-8 text-lg font-medium"
        >
          {isSubmitting ? 'Roasting...' : '🔥 Get Roasted'}
        </Button>
      </div>
    </form>
  );
}