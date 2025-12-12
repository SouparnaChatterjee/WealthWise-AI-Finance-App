'use client';

import { useState, useEffect } from 'react';
import { Brain, TrendingDown, TrendingUp, Loader2, RefreshCw, DollarSign } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { formatCurrency } from '@/lib/utils/format';
import { cn } from '@/lib/utils/cn';

interface BudgetRecommendation {
  category: string;
  currentBudget: number;
  recommendedBudget: number;
  reason: string;
}

interface RecommendationsData {
  recommendations: BudgetRecommendation[];
  generalAdvice: string;
  potentialSavings: number;
}

export function AIRecommendations() {
  const [data, setData] = useState<RecommendationsData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchRecommendations = async () => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/ai/recommendations');
      if (!response.ok) throw new Error('Failed to fetch recommendations');

      const result = await response.json();
      setData(result);
    } catch (err) {
      setError('Unable to load budget recommendations');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchRecommendations();
  }, []);

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Brain className="h-5 w-5 text-primary" />
            Budget Recommendations
          </CardTitle>
        </CardHeader>
        <CardContent className="flex items-center justify-center py-8">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </CardContent>
      </Card>
    );
  }

  if (error || !data) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Brain className="h-5 w-5 text-primary" />
            Budget Recommendations
          </CardTitle>
        </CardHeader>
        <CardContent className="text-center py-8">
          <p className="text-muted-foreground mb-4">{error || 'No data available'}</p>
          <Button variant="outline" onClick={fetchRecommendations}>
            <RefreshCw className="h-4 w-4 mr-2" />
            Retry
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="flex items-center gap-2">
          <Brain className="h-5 w-5 text-primary" />
          AI Budget Recommendations
        </CardTitle>
        <Button variant="ghost" size="icon" onClick={fetchRecommendations}>
          <RefreshCw className="h-4 w-4" />
        </Button>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Potential Savings Banner */}
        {data.potentialSavings > 0 && (
          <div className="p-4 rounded-xl bg-gradient-to-r from-finance-income/20 to-finance-income/5 border border-finance-income/30">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-finance-income/20">
                <DollarSign className="h-6 w-6 text-finance-income" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Potential Monthly Savings</p>
                <p className="text-2xl font-bold text-finance-income">
                  {formatCurrency(data.potentialSavings)}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Recommendations List */}
        <div className="space-y-4">
          {data.recommendations.map((rec, index) => {
            const difference = rec.recommendedBudget - rec.currentBudget;
            const isIncrease = difference > 0;

            return (
              <div
                key={index}
                className="p-4 rounded-lg border bg-card hover:shadow-md transition-shadow"
              >
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <p className="font-medium capitalize">{rec.category}</p>
                    <p className="text-sm text-muted-foreground">{rec.reason}</p>
                  </div>
                  <Badge
                    variant={isIncrease ? 'warning' : 'success'}
                    className="shrink-0"
                  >
                    {isIncrease ? (
                      <TrendingUp className="h-3 w-3 mr-1" />
                    ) : (
                      <TrendingDown className="h-3 w-3 mr-1" />
                    )}
                    {isIncrease ? 'Increase' : 'Decrease'}
                  </Badge>
                </div>
                <div className="flex items-center gap-4 mt-3">
                  <div className="flex-1">
                    <p className="text-xs text-muted-foreground">Current</p>
                    <p className="font-semibold">{formatCurrency(rec.currentBudget)}</p>
                  </div>
                  <div className="text-2xl text-muted-foreground">→</div>
                  <div className="flex-1">
                    <p className="text-xs text-muted-foreground">Recommended</p>
                    <p className={cn(
                      'font-semibold',
                      isIncrease ? 'text-warning' : 'text-finance-income'
                    )}>
                      {formatCurrency(rec.recommendedBudget)}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* General Advice */}
        <div className="p-4 rounded-xl bg-muted/50 border">
          <p className="text-sm font-medium mb-1">💡 Pro Tip</p>
          <p className="text-sm text-muted-foreground">{data.generalAdvice}</p>
        </div>
      </CardContent>
    </Card>
  );
}