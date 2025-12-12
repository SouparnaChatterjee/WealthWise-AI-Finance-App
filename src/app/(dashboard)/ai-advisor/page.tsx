import { Suspense } from 'react';
import { PageHeader } from '@/components/shared/page-header';
import { AIChat } from '@/components/ai/ai-chat';
import { AIInsightsCard } from '@/components/ai/ai-insights-card';
import { AIRecommendations } from '@/components/ai/ai-recommendations';
import { Skeleton } from '@/components/ui/skeleton';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Brain, Lightbulb, MessageSquare, TrendingUp } from 'lucide-react';

export default function AIAdvisorPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="AI Financial Advisor"
        description="Get personalized financial advice powered by AI"
      />

      {/* Feature Cards */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card className="card-hover">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-xl bg-purple-100 dark:bg-purple-900/30">
                <MessageSquare className="h-6 w-6 text-purple-600 dark:text-purple-400" />
              </div>
              <div>
                <h3 className="font-semibold">Chat Assistant</h3>
                <p className="text-sm text-muted-foreground">
                  Ask any financial question
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="card-hover">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-xl bg-blue-100 dark:bg-blue-900/30">
                <Lightbulb className="h-6 w-6 text-blue-600 dark:text-blue-400" />
              </div>
              <div>
                <h3 className="font-semibold">Smart Insights</h3>
                <p className="text-sm text-muted-foreground">
                  AI-analyzed spending patterns
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="card-hover">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-xl bg-emerald-100 dark:bg-emerald-900/30">
                <TrendingUp className="h-6 w-6 text-emerald-600 dark:text-emerald-400" />
              </div>
              <div>
                <h3 className="font-semibold">Budget Optimization</h3>
                <p className="text-sm text-muted-foreground">
                  Personalized recommendations
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* AI Chat */}
        <AIChat />

        {/* Insights & Recommendations */}
        <div className="space-y-6">
          <Suspense fallback={<Skeleton className="h-[400px]" />}>
            <AIInsightsCard />
          </Suspense>

          <Suspense fallback={<Skeleton className="h-[400px]" />}>
            <AIRecommendations />
          </Suspense>
        </div>
      </div>

      {/* Tips Section */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Brain className="h-5 w-5 text-primary" />
            How to Get the Most from AI Advisor
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <div className="p-4 rounded-lg bg-muted/50">
              <p className="font-medium mb-1">💬 Be Specific</p>
              <p className="text-sm text-muted-foreground">
                Ask detailed questions for better advice
              </p>
            </div>
            <div className="p-4 rounded-lg bg-muted/50">
              <p className="font-medium mb-1">📊 Track Regularly</p>
              <p className="text-sm text-muted-foreground">
                More data means more accurate insights
              </p>
            </div>
            <div className="p-4 rounded-lg bg-muted/50">
              <p className="font-medium mb-1">🎯 Set Goals</p>
              <p className="text-sm text-muted-foreground">
                Goals help AI provide targeted advice
              </p>
            </div>
            <div className="p-4 rounded-lg bg-muted/50">
              <p className="font-medium mb-1">🔄 Check Weekly</p>
              <p className="text-sm text-muted-foreground">
                Review insights regularly for best results
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}