'use client';

import { useState } from 'react';
import { ContentRemixer } from './components/ContentRemixer';
import { useUser } from './hooks/useUser';
import { RemixRequest } from './types';
import { remixContent } from './services/llm';
import { createRemixJob } from './services/user';

export default function Home() {
  const { user, loading, buyCredits, spendCredits } = useUser();

  const handleRemix = async (request: RemixRequest): Promise<string> => {
    if (!user) {
      throw new Error('User not found');
    }

    // Check credits
    if (user.creditBalance < 1) {
      throw new Error('Insufficient credits');
    }

    try {
      // Call LLM service
      const result = await remixContent({
        content: request.content,
        format: request.format,
        tone: request.tone,
        extractedSection: request.extractedSection,
      });

      // Deduct credits
      const success = spendCredits(1);
      if (!success) {
        throw new Error('Failed to deduct credits');
      }

      // Log the job
      createRemixJob(
        user.userId,
        request.content,
        request.format,
        request.tone,
        result
      );

      return result;
    } catch (error) {
      console.error('Remix failed:', error);
      throw error;
    }
  };

  const handleBuyCredits = () => {
    // In a real app, this would open a payment modal
    const confirmed = confirm('Purchase 100 credits for $5.00?');
    if (confirmed) {
      buyCredits(100);
      alert('Credits purchased successfully!');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-bg flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-bg flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-text-primary mb-2">
            Failed to load user
          </h1>
          <p className="text-text-secondary">
            Please refresh the page and try again.
          </p>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-bg py-8">
      <ContentRemixer
        creditBalance={user.creditBalance}
        onRemix={handleRemix}
        onBuyCredits={handleBuyCredits}
      />
    </main>
  );
}
