'use client';

import { useState } from 'react';
import { TextInput } from './ui/TextInput';
import { Dropdown } from './ui/Dropdown';
import { Button } from './ui/Button';
import { ContentCard } from './ui/ContentCard';
import { CreditDisplay } from './ui/CreditDisplay';
import { OutputFormat, ContentTone, RemixRequest } from '../types';

const FORMAT_OPTIONS = [
  { value: 'farcaster-post', label: 'Farcaster Post', description: 'Short, engaging post for Farcaster' },
  { value: 'twitter-thread', label: 'Twitter Thread', description: 'Multi-tweet thread format' },
  { value: 'linkedin-update', label: 'LinkedIn Update', description: 'Professional LinkedIn post' },
  { value: 'blog-summary', label: 'Blog Summary', description: 'Concise blog post summary' },
  { value: 'email-snippet', label: 'Email Snippet', description: 'Email-friendly content' },
];

const TONE_OPTIONS = [
  { value: 'casual', label: 'Casual', description: 'Relaxed and friendly' },
  { value: 'professional', label: 'Professional', description: 'Business-appropriate' },
  { value: 'technical', label: 'Technical', description: 'Detailed and precise' },
  { value: 'witty', label: 'Witty', description: 'Humorous and clever' },
  { value: 'persuasive', label: 'Persuasive', description: 'Compelling and convincing' },
  { value: 'friendly', label: 'Friendly', description: 'Warm and approachable' },
];

interface ContentRemixerProps {
  creditBalance: number;
  onRemix: (request: RemixRequest) => Promise<string>;
  onBuyCredits: () => void;
}

export function ContentRemixer({
  creditBalance,
  onRemix,
  onBuyCredits,
}: ContentRemixerProps) {
  const [inputContent, setInputContent] = useState('');
  const [selectedFormat, setSelectedFormat] = useState<OutputFormat | ''>('');
  const [selectedTone, setSelectedTone] = useState<ContentTone | ''>('');
  const [outputContent, setOutputContent] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [extractedSection, setExtractedSection] = useState('');

  const handleRemix = async () => {
    if (!inputContent.trim() || !selectedFormat || !selectedTone) {
      return;
    }

    if (creditBalance < 1) {
      alert('Insufficient credits. Please purchase more credits to continue.');
      return;
    }

    setIsLoading(true);
    try {
      const request: RemixRequest = {
        content: inputContent,
        format: selectedFormat as OutputFormat,
        tone: selectedTone as ContentTone,
        extractedSection: extractedSection || undefined,
      };

      const result = await onRemix(request);
      setOutputContent(result);
    } catch (error) {
      console.error('Remix failed:', error);
      alert('Failed to remix content. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = async () => {
    if (outputContent) {
      try {
        await navigator.clipboard.writeText(outputContent);
        alert('Content copied to clipboard!');
      } catch (error) {
        console.error('Failed to copy:', error);
        alert('Failed to copy content. Please select and copy manually.');
      }
    }
  };

  const canRemix = inputContent.trim() && selectedFormat && selectedTone && creditBalance >= 1;

  return (
    <div className="w-full max-w-md mx-auto p-4 space-y-6">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-2xl font-bold text-text-primary mb-2">
          ContentSynth AI
        </h1>
        <p className="text-text-secondary">
          Remix your content, amplify your reach. Effortlessly.
        </p>
      </div>

      {/* Credit Display */}
      <CreditDisplay
        balance={creditBalance}
        onBuyCredits={onBuyCredits}
      />

      {/* Input Section */}
      <ContentCard variant="input" title="Original Content">
        <div className="space-y-4">
          <TextInput
            value={inputContent}
            onChange={setInputContent}
            placeholder="Paste your content, URL, or text here..."
            variant="textarea"
            rows={6}
          />
          
          <TextInput
            value={extractedSection}
            onChange={setExtractedSection}
            placeholder="Optional: Highlight specific section to extract"
            variant="textarea"
            rows={2}
          />
        </div>
      </ContentCard>

      {/* Format and Tone Selection */}
      <div className="grid grid-cols-1 gap-4">
        <div>
          <label className="block text-sm font-medium text-text-primary mb-2">
            Output Format
          </label>
          <Dropdown
            value={selectedFormat}
            onChange={(value) => setSelectedFormat(value as OutputFormat)}
            options={FORMAT_OPTIONS}
            placeholder="Select output format"
            variant="format"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-text-primary mb-2">
            Content Tone
          </label>
          <Dropdown
            value={selectedTone}
            onChange={(value) => setSelectedTone(value as ContentTone)}
            options={TONE_OPTIONS}
            placeholder="Select tone"
            variant="tone"
          />
        </div>
      </div>

      {/* Remix Button */}
      <Button
        onClick={handleRemix}
        disabled={!canRemix}
        loading={isLoading}
        className="w-full"
        size="lg"
      >
        {isLoading ? 'Remixing...' : 'Remix Content (1 Credit)'}
      </Button>

      {/* Output Section */}
      {outputContent && (
        <ContentCard variant="output" title="Remixed Content">
          <div className="space-y-4">
            <div className="bg-white p-4 rounded-md border border-gray-200">
              <p className="text-text-primary whitespace-pre-wrap">
                {outputContent}
              </p>
            </div>
            <div className="flex space-x-2">
              <Button onClick={handleCopy} variant="secondary" className="flex-1">
                Copy to Clipboard
              </Button>
              <Button
                onClick={() => {
                  setInputContent('');
                  setOutputContent('');
                  setExtractedSection('');
                  setSelectedFormat('');
                  setSelectedTone('');
                }}
                variant="secondary"
              >
                Clear
              </Button>
            </div>
          </div>
        </ContentCard>
      )}
    </div>
  );
}
