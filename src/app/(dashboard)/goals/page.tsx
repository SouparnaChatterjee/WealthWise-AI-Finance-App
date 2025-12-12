import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { Plus } from 'lucide-react';
import connectDB from '@/lib/db';
import Goal from '@/lib/db/models/goal.model';
import { verifyToken } from '@/lib/auth/session';
import { PageHeader } from '@/components/shared/page-header';
import { Button } from '@/components/ui/button';
import { GoalList } from '@/components/goals/goal-list';
import { GoalForm } from '@/components/goals/goal-form';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';

interface GoalsPageProps {
  searchParams: { new?: string };
}

export default async function GoalsPage({ searchParams }: GoalsPageProps) {
  const cookieStore = await cookies();
  const token = cookieStore.get('token')?.value;

  if (!token) {
    redirect('/login');
  }

  const payload = await verifyToken(token);
  if (!payload) {
    redirect('/login');
  }

  await connectDB();

  const [activeGoals, completedGoals] = await Promise.all([
    Goal.find({ userId: payload.userId, isCompleted: false })
      .sort({ deadline: 1 })
      .lean(),
    Goal.find({ userId: payload.userId, isCompleted: true })
      .sort({ completedAt: -1 })
      .lean(),
  ]);

  const showNewDialog = searchParams.new === 'true';

  return (
    <div className="space-y-6">
      <PageHeader
        title="Financial Goals"
        description="Set and track your financial goals"
      >
        <Dialog defaultOpen={showNewDialog}>
          <DialogTrigger asChild>
            <Button className="gradient-bg">
              <Plus className="h-4 w-4 mr-2" />
              Create Goal
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Create New Goal</DialogTitle>
            </DialogHeader>
            <GoalForm />
          </DialogContent>
        </Dialog>
      </PageHeader>

      <Tabs defaultValue="active">
        <TabsList>
          <TabsTrigger value="active">
            Active ({activeGoals.length})
          </TabsTrigger>
          <TabsTrigger value="completed">
            Completed ({completedGoals.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="active" className="mt-6">
          <GoalList goals={JSON.parse(JSON.stringify(activeGoals))} />
        </TabsContent>

        <TabsContent value="completed" className="mt-6">
          <GoalList goals={JSON.parse(JSON.stringify(completedGoals))} />
        </TabsContent>
      </Tabs>
    </div>
  );
}