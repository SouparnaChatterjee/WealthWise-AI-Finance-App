'use client';

import { Suspense } from 'react';
import Link from 'next/link';
import { 
  PlusCircle, 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  Target, 
  Calendar,
  Eye,
  ArrowRight,
  Wallet,
  PiggyBank,
  Brain
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

export default function DashboardPage() {
  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Welcome Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground">Welcome back! 👋</h1>
          <p className="text-muted-foreground mt-1">Here's your financial overview</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
          <Link href="/transactions/new">
            <Button className="w-full sm:w-auto gradient-bg">
              <PlusCircle className="w-4 h-4 mr-2" />
              Add Transaction
            </Button>
          </Link>
          <Link href="/budgets/new">
            <Button variant="outline" className="w-full sm:w-auto">
              <Target className="w-4 h-4 mr-2" />
              Create Budget
            </Button>
          </Link>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <Card className="card-hover">
          <CardContent className="p-4 sm:p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Balance</p>
                <p className="text-2xl sm:text-3xl font-bold text-foreground">,563.00</p>
                <p className="text-xs sm:text-sm text-green-600 dark:text-green-400 flex items-center mt-1">
                  <TrendingUp className="w-3 h-3 sm:w-4 sm:h-4 mr-1" />
                  +12.5% from last month
                </p>
              </div>
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                <DollarSign className="w-5 h-5 sm:w-6 sm:h-6 text-green-600 dark:text-green-400" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="card-hover">
          <CardContent className="p-4 sm:p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">This Month Income</p>
                <p className="text-2xl sm:text-3xl font-bold text-finance-income">,450.00</p>
                <p className="text-xs sm:text-sm text-muted-foreground mt-1">3 transactions</p>
              </div>
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                <TrendingUp className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600 dark:text-blue-400" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="card-hover">
          <CardContent className="p-4 sm:p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">This Month Expenses</p>
                <p className="text-2xl sm:text-3xl font-bold text-finance-expense">,280.00</p>
                <p className="text-xs sm:text-sm text-muted-foreground mt-1">12 transactions</p>
              </div>
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center">
                <TrendingDown className="w-5 h-5 sm:w-6 sm:h-6 text-red-600 dark:text-red-400" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="card-hover">
          <CardContent className="p-4 sm:p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Active Goals</p>
                <p className="text-2xl sm:text-3xl font-bold text-foreground">3</p>
                <p className="text-xs sm:text-sm text-green-600 dark:text-green-400 mt-1">67% average progress</p>
              </div>
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center">
                <Target className="w-5 h-5 sm:w-6 sm:h-6 text-purple-600 dark:text-purple-400" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
        
        {/* Recent Transactions */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-3">
              <CardTitle className="text-lg sm:text-xl">Recent Transactions</CardTitle>
              <Link href="/transactions">
                <Button variant="ghost" size="sm">
                  <Eye className="w-4 h-4 mr-1" />
                  View all
                </Button>
              </Link>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Sample Transactions - Replace with actual data */}
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 rounded-lg border bg-card/50 hover:bg-muted/50 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center">
                      <span className="text-xs">🍔</span>
                    </div>
                    <div>
                      <p className="font-medium text-sm">Lunch at Restaurant</p>
                      <p className="text-xs text-muted-foreground">Food & Dining • Today</p>
                    </div>
                  </div>
                  <span className="text-sm font-medium text-finance-expense">-.50</span>
                </div>

                <div className="flex items-center justify-between p-3 rounded-lg border bg-card/50 hover:bg-muted/50 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                      <span className="text-xs">💼</span>
                    </div>
                    <div>
                      <p className="font-medium text-sm">Salary Payment</p>
                      <p className="text-xs text-muted-foreground">Income • Yesterday</p>
                    </div>
                  </div>
                  <span className="text-sm font-medium text-finance-income">+,200.00</span>
                </div>

                <div className="flex items-center justify-between p-3 rounded-lg border bg-card/50 hover:bg-muted/50 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                      <span className="text-xs">🏠</span>
                    </div>
                    <div>
                      <p className="font-medium text-sm">Monthly Rent</p>
                      <p className="text-xs text-muted-foreground">Housing • Dec 1</p>
                    </div>
                  </div>
                  <span className="text-sm font-medium text-finance-expense">-,200.00</span>
                </div>
              </div>

              {/* No Transactions State */}
              <div className="text-center py-6 hidden">
                <Wallet className="w-12 h-12 mx-auto text-muted-foreground mb-3" />
                <p className="text-muted-foreground mb-4">No transactions yet</p>
                <Link href="/transactions/new">
                  <Button className="gradient-bg">
                    <PlusCircle className="w-4 h-4 mr-2" />
                    Add your first transaction
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          
          {/* Budget Overview */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-3">
              <CardTitle className="text-lg">Budget Overview</CardTitle>
              <Link href="/budgets">
                <Button variant="ghost" size="sm">
                  <Eye className="w-4 h-4 mr-1" />
                  View all
                </Button>
              </Link>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Sample Budgets - Replace with actual data */}
              <div className="space-y-3">
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">Food & Dining</span>
                    <span className="text-sm text-muted-foreground"> / </span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div className="bg-yellow-500 h-2 rounded-full" style={{ width: '70%' }}></div>
                  </div>
                  <p className="text-xs text-muted-foreground">70% used •  remaining</p>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">Entertainment</span>
                    <span className="text-sm text-muted-foreground"> / </span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div className="bg-green-500 h-2 rounded-full" style={{ width: '25%' }}></div>
                  </div>
                  <p className="text-xs text-muted-foreground">25% used •  remaining</p>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">Transportation</span>
                    <span className="text-sm text-muted-foreground"> / </span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div className="bg-red-500 h-2 rounded-full" style={{ width: '100%' }}></div>
                  </div>
                  <p className="text-xs text-red-600 dark:text-red-400">120% used •  over budget</p>
                </div>
              </div>

              {/* No Budgets State */}
              <div className="text-center py-6 hidden">
                <PiggyBank className="w-12 h-12 mx-auto text-muted-foreground mb-3" />
                <p className="text-muted-foreground mb-4">No budgets created</p>
                <Link href="/budgets/new">
                  <Button className="gradient-bg w-full">
                    <Target className="w-4 h-4 mr-2" />
                    Create your first budget
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Link href="/transactions/new" className="block">
                <div className="flex items-center gap-3 p-3 rounded-lg border hover:bg-muted/50 transition-colors cursor-pointer">
                  <PlusCircle className="w-5 h-5 text-primary" />
                  <span className="font-medium">Add Transaction</span>
                </div>
              </Link>
              
              <Link href="/budgets/new" className="block">
                <div className="flex items-center gap-3 p-3 rounded-lg border hover:bg-muted/50 transition-colors cursor-pointer">
                  <Target className="w-5 h-5 text-primary" />
                  <span className="font-medium">Create Budget</span>
                </div>
              </Link>
              
              <Link href="/goals/new" className="block">
                <div className="flex items-center gap-3 p-3 rounded-lg border hover:bg-muted/50 transition-colors cursor-pointer">
                  <Calendar className="w-5 h-5 text-primary" />
                  <span className="font-medium">Set Goal</span>
                </div>
              </Link>
              
              <Link href="/dashboard/ai-advisor" className="block">
                <div className="flex items-center gap-3 p-3 rounded-lg border hover:bg-muted/50 transition-colors cursor-pointer">
                  <Brain className="w-5 h-5 text-primary" />
                  <span className="font-medium">Ask AI Advisor</span>
                </div>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* CTA Section */}
      <Card className="gradient-bg">
        <CardContent className="p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="text-white">
              <h3 className="text-lg sm:text-xl font-bold mb-1">Ready to optimize your finances?</h3>
              <p className="text-white/80 text-sm sm:text-base">Get personalized AI recommendations based on your spending patterns.</p>
            </div>
            <Link href="/dashboard/ai-advisor">
              <Button variant="secondary" className="bg-white text-gray-900 hover:bg-white/90">
                Try AI Advisor
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
