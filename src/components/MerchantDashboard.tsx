import React from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { 
  BarChart3, 
  MousePointer2, 
  Tag, 
  TrendingUp, 
  Plus, 
  History, 
  Settings,
  ArrowLeft
} from 'lucide-react';

export const MerchantDashboard: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const stats = [
    { label: 'Total Deal Clicks', value: '12,450', icon: MousePointer2, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Coupons Claimed', value: '4,120', icon: Tag, color: 'text-green-600', bg: 'bg-green-50' },
    { label: 'Conversion Rate', value: '33.1%', icon: TrendingUp, color: 'text-purple-600', bg: 'bg-purple-50' },
    { label: 'Active Deals', value: '8', icon: BarChart3, color: 'text-orange-600', bg: 'bg-orange-50' },
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <button 
            onClick={onBack}
            className="flex items-center text-sm text-muted-foreground hover:text-primary mb-2 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-1" /> Back to Home
          </button>
          <h1 className="text-3xl font-bold">Merchant Dashboard</h1>
          <p className="text-muted-foreground">Welcome back, Nike Official Store</p>
        </div>
        <Button className="font-bold gap-2 h-12">
          <Plus className="w-5 h-5" /> CREATE NEW DEAL
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat, idx) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
          >
            <Card>
              <CardContent className="p-6 flex items-center gap-4">
                <div className={`p-3 rounded-xl ${stat.bg} ${stat.color}`}>
                  <stat.icon className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
                  <h3 className="text-2xl font-bold">{stat.value}</h3>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Recent Performance</CardTitle>
            <Button variant="outline" size="sm">Last 30 Days</Button>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] flex items-end justify-between gap-2 pt-4">
              {[60, 45, 80, 55, 90, 75, 40, 65, 85, 70, 95, 80].map((height, i) => (
                <div 
                  key={i} 
                  className="w-full bg-primary/20 hover:bg-primary rounded-t-sm transition-colors cursor-pointer relative group"
                  style={{ height: `${height}%` }}
                >
                  <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-black text-white text-[10px] px-1.5 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                    {height * 10} clicks
                  </div>
                </div>
              ))}
            </div>
            <div className="flex justify-between mt-4 text-[10px] text-muted-foreground uppercase tracking-widest font-bold">
              <span>Jan</span>
              <span>Jun</span>
              <span>Dec</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Quick Links</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {[
              { label: 'Claim History', icon: History },
              { label: 'Store Settings', icon: Settings },
              { label: 'Payment Methods', icon: Tag },
            ].map((link) => (
              <Button key={link.label} variant="ghost" className="w-full justify-start gap-3 h-12">
                <link.icon className="w-5 h-5 text-muted-foreground" />
                {link.label}
              </Button>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};