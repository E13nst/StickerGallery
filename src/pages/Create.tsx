import { useState } from 'react';
import Layout from '../components/Layout';
import CurrencyDisplay from '../components/CurrencyDisplay';
import { Upload, Type, Wand2, Eye, Download, AlertTriangle } from 'lucide-react';

const Create = () => {
  const [step, setStep] = useState<'input' | 'preview' | 'processing'>('input');
  const [prompt, setPrompt] = useState('');
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [generatedSticker, setGeneratedSticker] = useState<string | null>(null);
  const [removeWatermark, setRemoveWatermark] = useState(false);

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setUploadedImage(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleGenerate = async () => {
    setStep('processing');
    // Simulate AI processing
    setTimeout(() => {
      setGeneratedSticker('/api/placeholder/400/400');
      setStep('preview');
    }, 3000);
  };

  const ProcessingScreen = () => (
    <div className="flex flex-col items-center justify-center py-12 px-4">
      <div className="w-20 h-20 bg-gradient-to-r from-primary to-accent rounded-full flex items-center justify-center mb-6 animate-pulse-soft">
        <Wand2 className="w-8 h-8 text-white" />
      </div>
      <h2 className="text-xl font-semibold text-foreground mb-2">Creating your sticker...</h2>
      <p className="text-muted-foreground text-center mb-6">
        Our AI is working its magic. This usually takes 10-30 seconds.
      </p>
      <div className="w-48 h-2 bg-muted rounded-full overflow-hidden">
        <div className="h-full bg-gradient-to-r from-primary to-accent rounded-full animate-pulse" style={{width: '60%'}} />
      </div>
    </div>
  );

  const PreviewScreen = () => (
    <div className="p-4 space-y-6">
      {/* Generated Sticker Preview */}
      <div className="bg-card border border-border rounded-xl p-6 text-center">
        <h2 className="font-semibold text-foreground mb-4">Your Sticker is Ready!</h2>
        <div className="relative inline-block">
          <img 
            src={generatedSticker!} 
            alt="Generated sticker"
            className="w-48 h-48 object-cover rounded-xl mx-auto"
          />
          {!removeWatermark && (
            <div className="absolute bottom-2 right-2 bg-black/50 text-white text-xs px-2 py-1 rounded">
              StickerApp
            </div>
          )}
        </div>
      </div>

      {/* Watermark Options */}
      <div className="bg-warning-light border border-warning/20 rounded-xl p-4">
        <div className="flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-warning flex-shrink-0 mt-0.5" />
          <div className="flex-1">
            <h3 className="font-medium text-foreground mb-2">Remove Watermark</h3>
            <p className="text-sm text-muted-foreground mb-3">
              Your sticker includes a small watermark. Remove it to get the clean version.
            </p>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 text-sm">
                <CurrencyDisplay type="stars" amount={100} size="sm" />
                <span className="text-muted-foreground">or</span>
                <CurrencyDisplay type="art-points" amount={1000} size="sm" />
              </div>
              <button
                onClick={() => setRemoveWatermark(!removeWatermark)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  removeWatermark 
                    ? 'bg-success text-success-foreground' 
                    : 'bg-warning text-warning-foreground hover:bg-warning/90'
                }`}
              >
                {removeWatermark ? 'Purchased' : 'Remove Watermark'}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="space-y-3">
        <button className="w-full btn-telegram">
          <Download className="w-4 h-4" />
          Download Sticker
        </button>
        <button 
          onClick={() => setStep('input')}
          className="w-full px-4 py-2.5 border border-border rounded-xl text-foreground hover:bg-muted transition-colors"
        >
          Create Another
        </button>
      </div>
    </div>
  );

  if (step === 'processing') {
    return (
      <Layout title="Creating Sticker" showBackButton>
        <ProcessingScreen />
      </Layout>
    );
  }

  if (step === 'preview') {
    return (
      <Layout title="Sticker Preview" showBackButton>
        <PreviewScreen />
      </Layout>
    );
  }

  return (
    <Layout title="Create Sticker">
      <div className="p-4 space-y-6">
        {/* Header */}
        <div className="text-center">
          <h1 className="text-2xl font-bold text-foreground mb-2">Create AI Sticker</h1>
          <p className="text-muted-foreground">
            Upload a photo or describe what you want to create
          </p>
        </div>

        {/* Upload Section */}
        <div className="space-y-4">
          <h2 className="font-semibold text-foreground">Upload Photo/Video</h2>
          <label className="block">
            <input
              type="file"
              accept="image/*,video/*"
              onChange={handleImageUpload}
              className="hidden"
            />
            <div className="border-2 border-dashed border-border rounded-xl p-8 text-center hover:border-primary/50 transition-colors cursor-pointer">
              {uploadedImage ? (
                <div className="space-y-3">
                  <img 
                    src={uploadedImage} 
                    alt="Uploaded" 
                    className="w-32 h-32 object-cover rounded-lg mx-auto"
                  />
                  <p className="text-sm text-success font-medium">Image uploaded successfully</p>
                </div>
              ) : (
                <div className="space-y-3">
                  <Upload className="w-12 h-12 text-muted-foreground mx-auto" />
                  <div>
                    <p className="font-medium text-foreground">Upload your media</p>
                    <p className="text-sm text-muted-foreground">
                      Supports JPG, PNG, GIF, MP4 (max 10MB)
                    </p>
                  </div>
                </div>
              )}
            </div>
          </label>
        </div>

        {/* Text Prompt */}
        <div className="space-y-4">
          <h2 className="font-semibold text-foreground">Or Describe Your Sticker</h2>
          <div className="relative">
            <Type className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
            <textarea
              placeholder="Describe your sticker... (e.g., 'A cute cat with sunglasses waving hello')"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-muted border-0 rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 resize-none h-24"
            />
          </div>
        </div>

        {/* Style Suggestions */}
        <div className="space-y-3">
          <h3 className="font-medium text-foreground">Quick Styles</h3>
          <div className="flex flex-wrap gap-2">
            {['Anime style', 'Minimalist', 'Cartoon', 'Realistic', 'Pixel art'].map((style) => (
              <button
                key={style}
                onClick={() => setPrompt(prev => prev + (prev ? ', ' : '') + style)}
                className="px-3 py-1.5 text-sm bg-muted text-muted-foreground rounded-lg hover:bg-muted/80 transition-colors"
              >
                {style}
              </button>
            ))}
          </div>
        </div>

        {/* Generate Button */}
        <button
          onClick={handleGenerate}
          disabled={!uploadedImage && !prompt.trim()}
          className="w-full btn-telegram disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Wand2 className="w-4 h-4" />
          Generate Sticker
        </button>

        {/* Pricing Info */}
        <div className="bg-muted/50 rounded-xl p-4">
          <h3 className="font-medium text-foreground mb-2">Generation Cost</h3>
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Basic generation (with watermark)</span>
            <span className="text-success font-medium">Free</span>
          </div>
          <div className="flex items-center justify-between text-sm mt-1">
            <span className="text-muted-foreground">Remove watermark</span>
            <div className="flex items-center gap-2">
              <CurrencyDisplay type="stars" amount={100} size="sm" />
              <span className="text-muted-foreground">or</span>
              <CurrencyDisplay type="art-points" amount={1000} size="sm" />
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Create;