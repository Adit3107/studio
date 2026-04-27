"use client"

import { useState, useEffect } from 'react';
import { Sparkles, Loader2 } from 'lucide-react';
import { explainPricing, PricingExplanationInput } from '@/ai/flows/pricing-explanation-ai-tool';
import { PriceRule } from '@/lib/data-service';

interface PricingExplanationProps {
  venueName: string;
  sportName: string;
  pricingRules: PriceRule[];
}

export default function PricingExplanation({ venueName, sportName, pricingRules }: PricingExplanationProps) {
  const [explanation, setExplanation] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function getExplanation() {
      setLoading(true);
      try {
        const result = await explainPricing({
          venueName,
          sportName,
          pricingRules: pricingRules.map(r => ({
            dayType: r.dayType,
            timeType: r.timeType,
            amount: r.amount
          }))
        });
        setExplanation(result.explanation);
      } catch (error) {
        console.error("AI explanation failed", error);
      } finally {
        setLoading(false);
      }
    }
    getExplanation();
  }, [venueName, sportName, pricingRules]);

  return (
    <div className="bg-primary/5 border border-primary/10 rounded-xl p-4 mt-6">
      <div className="flex items-center gap-2 mb-3">
        <Sparkles className="w-5 h-5 text-primary" />
        <h4 className="font-bold text-primary">AI Pricing Insights</h4>
      </div>
      
      {loading ? (
        <div className="flex items-center gap-2 text-muted-foreground py-4">
          <Loader2 className="w-4 h-4 animate-spin" />
          <span className="text-sm italic">Analyzing pricing rules...</span>
        </div>
      ) : explanation ? (
        <p className="text-sm leading-relaxed text-slate-700">{explanation}</p>
      ) : (
        <p className="text-sm text-muted-foreground italic">Pricing explanation currently unavailable.</p>
      )}
    </div>
  );
}
