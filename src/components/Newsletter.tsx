import React, { useState } from 'react';
import { Mail, CheckCircle2 } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { toast } from 'sonner';

export const Newsletter: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    toast.success('Subscription successful! Check your inbox.');
  };

  return (
    <section className="py-20 bg-primary/5">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="bg-background rounded-3xl p-8 md:p-16 text-center shadow-sm border relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full -mr-16 -mt-16 blur-3xl" />
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-blue-500/10 rounded-full -ml-16 -mb-16 blur-3xl" />
          
          <Mail className="w-16 h-16 mx-auto mb-6 text-primary" />
          
          <h2 className="text-3xl md:text-4xl font-black mb-4">Never Miss a Hot Deal Again!</h2>
          <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">
            Join our mailing list and get hand-picked top discounts delivered to your inbox every morning.
          </p>

          {!subscribed ? (
            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto">
              <Input
                type="email"
                placeholder="Enter your email address"
                className="h-14 rounded-xl px-6"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <Button type="submit" size="lg" className="h-14 px-8 font-bold rounded-xl whitespace-nowrap">
                SUBSCRIBE NOW
              </Button>
            </form>
          ) : (
            <div className="flex flex-col items-center gap-2 text-green-600 animate-in fade-in zoom-in duration-300">
              <CheckCircle2 className="w-10 h-10" />
              <p className="text-xl font-bold">You're on the list!</p>
            </div>
          )}
          
          <p className="text-xs text-muted-foreground mt-6">
            By subscribing, you agree to our Terms of Service and Privacy Policy.
          </p>
        </div>
      </div>
    </section>
  );
};