import React, { useState } from 'react';
import { GoogleGenAI } from '@google/genai';
import { jsPDF } from 'jspdf';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './ui/card';
import Button from './ui/button';
import Label from './ui/label';
import Select from './ui/select';
import { FileTextIcon, Loader2, CopyIcon, DownloadIcon, XIcon, CheckCircleIcon } from './icons';
import type { ReputationData, StrategyData } from '../types';

interface PressReleaseGeneratorCardProps {
  reputationData: ReputationData[];
  strategyData: StrategyData[];
}

const PressReleaseGeneratorCard: React.FC<PressReleaseGeneratorCardProps> = ({ reputationData, strategyData }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [tone, setTone] = useState<'Favourable' | 'Neutral' | 'Unfavourable'>('Favourable');
  const [isLoading, setIsLoading] = useState(false);
  const [generatedText, setGeneratedText] = useState('');
  const [error, setError] = useState('');
  const [isCopied, setIsCopied] = useState(false);
  
  const hasData = reputationData.length > 0 || strategyData.length > 0;

  const handleGenerate = async () => {
    if (!process.env.API_KEY) {
      setError("API key is not configured. Please set up the API_KEY environment variable.");
      return;
    }
    setIsLoading(true);
    setError('');
    setGeneratedText('');

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      
      const summary = `
        Reputation Data Summary: ${reputationData.length} total mentions.
        - Positive: ${reputationData.filter(d => d.sentiment === 'positive').length}
        - Neutral: ${reputationData.filter(d => d.sentiment === 'neutral').length}
        - Negative: ${reputationData.filter(d => d.sentiment === 'negative').length}
        
        Strategy Data Summary: ${strategyData.length} reports.
        - Key Headline: ${strategyData[0]?.headline || 'N/A'}
        - Recommended Strategy: ${strategyData[0]?.recommended_strategy || 'N/A'}
      `;

      const prompt = `Based on the following data summary, write a professional press release with a '${tone}' tone. The press release should be concise, well-structured, and ready for public distribution.\n\nData Summary:\n${summary}`;
      
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
      });

      setGeneratedText(response.text);
    } catch (err) {
      console.error("Error generating press release:", err);
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
      setIsModalOpen(false);
    }
  };

  const handleCopyToClipboard = () => {
    navigator.clipboard.writeText(generatedText);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };
  
  const handleDownloadPdf = () => {
    const doc = new jsPDF();
    const splitText = doc.splitTextToSize(generatedText, 180);
    doc.text(splitText, 10, 10);
    doc.save('press-release.pdf');
  };

  return (
    <>
      <Card className="flex flex-col">
        <CardHeader>
          <div className="flex items-center gap-3">
            <FileTextIcon className="h-7 w-7 text-primary" />
            <div>
              <CardTitle>Generate Press Release (Text)</CardTitle>
              <CardDescription>Generate an AI-powered press release based on sentiment tone.</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="flex-1">
          {generatedText ? (
            <div className="space-y-4">
              <div className="h-64 overflow-y-auto p-4 border rounded-md bg-muted/50 whitespace-pre-wrap text-sm">
                {generatedText}
              </div>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" onClick={handleCopyToClipboard}>
                  {isCopied ? <CheckCircleIcon className="h-4 w-4 mr-2 text-green-500" /> : <CopyIcon className="h-4 w-4 mr-2" />}
                  {isCopied ? 'Copied!' : 'Copy'}
                </Button>
                <Button variant="outline" size="sm" onClick={handleDownloadPdf}>
                  <DownloadIcon className="h-4 w-4 mr-2" />
                  Download PDF
                </Button>
              </div>
            </div>
          ) : (
             <div className="h-full flex items-center justify-center text-muted-foreground bg-muted/30 rounded-md">
                {isLoading ? <Loader2 className="h-8 w-8 animate-spin" /> : 'Press release will appear here...'}
             </div>
          )}
        </CardContent>
        <CardFooter className="border-t pt-6">
          <Button onClick={() => setIsModalOpen(true)} disabled={!hasData || isLoading}>
            <FileTextIcon className="h-4 w-4 mr-2"/>
            Generate Press Release
          </Button>
          {!hasData && <p className="text-xs text-muted-foreground ml-4">Waiting for assessment data to be loaded...</p>}
        </CardFooter>
      </Card>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <Card className="w-full max-w-md" onClick={(e) => e.stopPropagation()}>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Generate Press Release</CardTitle>
              <Button variant="ghost" size="icon" onClick={() => setIsModalOpen(false)}><XIcon className="h-5 w-5"/></Button>
            </CardHeader>
            <CardContent className="space-y-4">
              {error && <p className="text-sm text-destructive">{error}</p>}
              <div className="space-y-2">
                <Label htmlFor="tone">Select Tone</Label>
                <Select id="tone" value={tone} onChange={(e) => setTone(e.target.value as any)}>
                  <option value="Favourable">Favourable</option>
                  <option value="Neutral">Neutral</option>
                  <option value="Unfavourable">Unfavourable</option>
                </Select>
              </div>
            </CardContent>
            <CardFooter>
              <Button onClick={handleGenerate} disabled={isLoading}>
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

export default PressReleaseGeneratorCard;
