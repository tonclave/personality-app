import { useState } from 'react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { RadioGroup, RadioGroupItem } from '../components/ui/radio-group';
import { Label } from '../components/ui/label';
import { Copy, Camera, X } from 'lucide-react';
import { getCardThemes } from '../utils/roastTemplates';

interface ShareCardProps {
  name: string;
  oneLiner: string;
  onClose: () => void;
}

export function ShareCard({ name, oneLiner, onClose }: ShareCardProps) {
  const [selectedTheme, setSelectedTheme] = useState('dark');
  const themes = getCardThemes();
  const currentTheme = themes.find(t => t.id === selectedTheme) || themes[0];

  const handleCopy = () => {
    const text = `"${oneLiner}" - ${name}\n\nGet roasted at RoastMe.app`;
    navigator.clipboard.writeText(text);
  };

  const handleScreenshot = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl p-6 max-w-lg w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-slate-900">Share Your Roast</h2>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="h-8 w-8"
          >
            <X className="w-4 h-4" />
          </Button>
        </div>

        {/* Theme Selector */}
        <div className="mb-6">
          <Label className="text-sm font-medium text-slate-700 mb-3 block">Card Style</Label>
          <RadioGroup
            value={selectedTheme}
            onValueChange={setSelectedTheme}
            className="flex gap-3"
          >
            {themes.map((theme) => (
              <div key={theme.id} className="flex items-center space-x-2">
                <RadioGroupItem value={theme.id} id={theme.id} />
                <Label htmlFor={theme.id} className="cursor-pointer">
                  {theme.name}
                </Label>
              </div>
            ))}
          </RadioGroup>
        </div>

        {/* Preview Card */}
        <Card className={`${currentTheme.bgClass} ${currentTheme.borderClass} border-2 mb-6`}>
          <div className={`p-8 text-center ${currentTheme.textClass}`}>
            <div className="mb-6">
              <h3 className={`text-2xl font-bold ${currentTheme.accentClass} mb-2`}>
                RoastMe.app
              </h3>
              <p className="text-sm opacity-70">The truth hurts</p>
            </div>
            
            <div className="mb-6">
              <p className={`text-lg font-medium mb-4 ${currentTheme.textClass}`}>
                {name}'s Roast
              </p>
              <p className={`text-xl italic ${currentTheme.accentClass}`}>
                "{oneLiner}"
              </p>
            </div>

            <div className={`text-sm opacity-60 pt-4 border-t ${currentTheme.borderClass}`}>
              Compare with friends →
            </div>
          </div>
        </Card>

        {/* Action Buttons */}
        <div className="flex gap-3">
          <Button
            onClick={handleCopy}
            variant="outline"
            className="flex-1 h-12"
          >
            <Copy className="w-4 h-4 mr-2" />
            Copy Text
          </Button>
          <Button
            onClick={handleScreenshot}
            className="flex-1 bg-red-500 hover:bg-red-600 h-12"
          >
            <Camera className="w-4 h-4 mr-2" />
            Screenshot
          </Button>
        </div>

        <p className="text-center text-sm text-slate-500 mt-4">
          Take a screenshot of the card above to share
        </p>
      </div>
    </div>
  );
}