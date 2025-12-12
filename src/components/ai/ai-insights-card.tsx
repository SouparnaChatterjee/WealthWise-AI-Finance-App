'use client';

import { useState, useEffect } from 'react';
import { Brain, Lightbulb, TrendingUp, AlertTriangle, Loader2, RefreshCw } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils/cn';

interface Insight {
  type: 'positive' | 'warning' | 'tip';
  title: string;
  description: string;
}

interface InsightsData {
  insights: Insight[];
  savingsScore: number;
  recommendation: string;
}

export function AIInsightsCard() {
  const [data, setData] = useState<InsightsData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchInsights = async () => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/ai/insights');
      if (!response.ok) throw new Error('Failed to fetch insights');

      const result = await response.json();
      setData(result);
    } catch (err) {
      setError('Unable to load AI insights');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchInsights();
  }, []);

  const getInsightIcon = (type: Insight['type']) => {
    switch (type) {
      case 'positive':
        return <TrendingUp className="h-4 w-4 text-finance-income" />;
      case 'warning':
        return <AlertTriangle className="h-4 w-4 text-warning" />;
      case 'tip':
        return <Lightbulb className="h-4 w-4 text-finance-savings" />;
    }
  };

  const getInsightColor = (type: Insight['type']) => {
    switch (type) {
      case 'positive':
        return 'border-finance-income/30 bg-finance-income/5';
      case 'warning':
        return 'border-warning/30 bg-warning/5';
      case 'tip':
        return 'border-finance-savings/30 bg-finance-savings/5';
    }
  };

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Brain className="h-5 w-5 text-primary" />
            AI Insights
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
            AI Insights
          </CardTitle>
        </CardHeader>
        <CardContent className="text-center py-8">
          <p className="text-muted-foreground mb-4">{error || 'No data available'}</p>
          <Button variant="outline" onClick={fetchInsights}>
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
          AI Insights
          <Badge variant="secondary" className="ml-2">
            <Lightbulb className="h-3 w-3 mr-1" />
            AI Generated
          </Badge>
        </CardTitle>
        <Button variant="ghost" size="icon" onClick={fetchInsights}>
          <RefreshCw className="h-4 w-4" />
        </Button>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Savings Score */}
        <div className="p-4 rounded-xl bg-gradient-to-br from-primary/10 to-primary/5 border">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium">Financial Health Score</span>
            <span className="text-2xl font-bold text-primary">{data.savingsScore}</span>
          </div>
          <Progress value={data.savingsScore} className="h-2" />
          <p className="text-xs text-muted-foreground mt-2">
            Based on your spending patterns and savings rate
          </p>
        </div>

        {/* Insights */}
        <div className="space-y-3">
          {data.insights.map((insight, index) => (
            <div
              key={index}
              className={cn(
                'p-4 rounded-lg border',
                getInsightColor(insight.type)
              )}
            >
              <div className="flex items-start gap-3">
                <div className="shrink-0 mt-0.5">
                  {getInsightIcon(insight.type)}
                </div>
                <div>
                  <p className="font-medium text-sm">{insight.title}</p>
                  <p className="text-sm text-muted-foreground mt-1">
                    {insight.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Recommendation */}
        <div className="p-4 rounded-xl gradient-bg text-white">
          <div className="flex items-center gap-2 mb-2">
            <Lightbulb className="h-5 w-5" />
            <span className="font-semibold">Top Recommendation</span>
          </div>
          <p className="text-sm text-emerald-100">{data.recommendation}</p>
        </div>
      </CardContent>
    </Card>
  );
}