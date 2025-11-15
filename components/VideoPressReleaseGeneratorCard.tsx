import React, { useState, useEffect, useRef } from 'react';
import { GoogleGenAI } from '@google/genai';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './ui/card';
import Button from './ui/button';
import Label from './ui/label';
import Select from './ui/select';
import { VideoIcon, Loader2, XIcon } from './icons';
import type { ReputationData, StrategyData } from '../types';

// Fix: Resolve TypeScript error by defining a named AIStudio interface for window.aistudio. This resolves a conflict with existing global type declarations by ensuring type consistency, as suggested by the compiler error message.
declare global {
    interface AIStudio {
      hasSelectedApiKey: () => Promise<boolean>;
      openSelectKey: () => Promise<void>;
    }
    interface Window {
      // FIX: Made the `aistudio` property optional to resolve a conflict with another potential global declaration. The application logic already checks for the existence of `window.aistudio` before using it.
      aistudio?: AIStudio;
    }
}

interface VideoPressReleaseGeneratorCardProps {
  reputationData: ReputationData[];
  strategyData: StrategyData[];
}

const VideoPressReleaseGeneratorCard: React.FC<VideoPressReleaseGeneratorCardProps> = ({ reputationData, strategyData }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [tone, setTone] = useState<'Favourable' | 'Neutral' | 'Unfavourable'>('Favourable');
  const [isLoading, setIsLoading] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState('');
  const [videoUrl, setVideoUrl] = useState('');
  const [error, setError] = useState('');
  const [hasApiKey, setHasApiKey] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const hasData = reputationData.length > 0 || strategyData.length > 0;

  useEffect(() => {
    const checkApiKey = async () => {
      if (window.aistudio) {
        const keySelected = await window.aistudio.hasSelectedApiKey();
        setHasApiKey(keySelected);
      }
    };
    checkApiKey();
  }, []);

  const handleSelectKey = async () => {
    if (window.aistudio) {
      await window.aistudio.openSelectKey();
      // Assume success and update state to re-enable generate button
      setHasApiKey(true);
    }
  };

  const handleGenerate = async () => {
    if (!hasApiKey || !process.env.API_KEY) {
      setError("Please select an API key first.");
      return;
    }

    setIsLoading(true);
    setLoadingMessage('Initializing video generation...');
    setError('');
    setVideoUrl('');

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

      const person = reputationData[0]?.person || strategyData[0]?.person || 'the subject';
      const prompt = `Create a short, 15-second video press release about ${person}. The video should have a professional and informative tone, summarizing recent events with a '${tone}' sentiment.`;

      let operation = await ai.models.generateVideos({
        model: 'veo-3.1-fast-generate-preview',
        prompt: prompt,
        config: {
          numberOfVideos: 1,
          resolution: '720p',
          aspectRatio: '16:9'
        }
      });

      setLoadingMessage('Generating video... This can take a few minutes.');
      
      while (!operation.done) {
        await new Promise(resolve => setTimeout(resolve, 10000));
        operation = await ai.operations.getVideosOperation({ operation: operation });
      }

      const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;
      if (!downloadLink) {
        throw new Error('Video generation finished, but no download link was provided.');
      }
      
      setLoadingMessage('Fetching video...');
      const response = await fetch(`${downloadLink}&key=${process.env.API_KEY}`);
      if (!response.ok) {
        throw new Error(`Failed to fetch video file (Status: ${response.status})`);
      }

      const videoBlob = await response.blob();
      const url = URL.createObjectURL(videoBlob);
      setVideoUrl(url);

    } catch (err) {
      console.error("Error generating video:", err);
      let errorMessage = err instanceof Error ? err.message : 'An unknown error occurred.';
      if (errorMessage.includes("Requested entity was not found")) {
        errorMessage = "API Key is invalid. Please select a new one.";
        setHasApiKey(false); // Reset key state
      }
      setError(errorMessage);
    } finally {
      setIsLoading(false);
      setLoadingMessage('');
      setIsModalOpen(false);
    }
  };
  
  const handleReplay = () => {
    if (videoRef.current) {
        videoRef.current.currentTime = 0;
        videoRef.current.play();
    }
  };

  return (
    <>
      <Card className="flex flex-col">
        <CardHeader>
          <div className="flex items-center gap-3">
            <VideoIcon className="h-7 w-7 text-primary" />
            <div>
              <CardTitle>Generate Video Press Release</CardTitle>
              <CardDescription>Create an AI-generated short video summarizing the event sentiment.</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="flex-1">
          {videoUrl ? (
            <div className="space-y-4">
              <video ref={videoRef} src={videoUrl} controls className="w-full rounded-lg" />
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" onClick={handleReplay}>Replay</Button>
                <a href={videoUrl} download="press-release-video.mp4">
                  <Button variant="outline" size="sm">Download</Button>
                </a>
              </div>
            </div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-muted-foreground bg-muted/30 rounded-md p-4 text-center">
              {isLoading ? (
                <>
                  <Loader2 className="h-8 w-8 animate-spin mb-4" />
                  <p>{loadingMessage}</p>
                </>
              ) : error ? (
                <p className="text-destructive">{error}</p>
              ) : (
                'Video press release will appear here...'
              )}
            </div>
          )}
        </CardContent>
        <CardFooter className="border-t pt-6">
          <Button onClick={() => setIsModalOpen(true)} disabled={!hasData || isLoading}>
            <VideoIcon className="h-4 w-4 mr-2"/>
            Generate Video
          </Button>
           {!hasData && <p className="text-xs text-muted-foreground ml-4">Waiting for assessment data to be loaded...</p>}
        </CardFooter>
      </Card>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <Card className="w-full max-w-md" onClick={(e) => e.stopPropagation()}>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Generate Video</CardTitle>
              <Button variant="ghost" size="icon" onClick={() => setIsModalOpen(false)}><XIcon className="h-5 w-5"/></Button>
            </CardHeader>
            <CardContent className="space-y-4">
               {!hasApiKey && (
                 <div className="p-3 bg-amber-100 border border-amber-300 rounded-md text-sm text-amber-800">
                    <p>Video generation is a premium feature. Please select your API key to proceed.
                        <a href="https://ai.google.dev/gemini-api/docs/billing" target="_blank" rel="noopener noreferrer" className="underline ml-1">Learn about billing</a>.
                    </p>
                    <Button size="sm" className="mt-2" onClick={handleSelectKey}>Select API Key</Button>
                 </div>
               )}
              <div className="space-y-2">
                <Label htmlFor="tone-video">Select Tone</Label>
                <Select id="tone-video" value={tone} onChange={(e) => setTone(e.target.value as any)}>
                  <option value="Favourable">Favourable</option>
                  <option value="Neutral">Neutral</option>
                  <option value="Unfavourable">Unfavourable</option>
                </Select>
              </div>
            </CardContent>
            <CardFooter>
              <Button onClick={handleGenerate} disabled={isLoading || !hasApiKey}>
                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Generate
              </Button>
            </CardFooter>
          </Card>
        </div>
      )}
    </>
  );
};

export default VideoPressReleaseGeneratorCard;
