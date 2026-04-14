import React from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { toast } from 'sonner';
import { motion } from 'framer-motion';

export const SubmissionForm: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Your deal has been submitted for review!');
    onBack();
  };

  return (
    <div className="container mx-auto px-4 py-12 max-w-2xl">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
      >
        <Card className="shadow-xl border-t-4 border-t-primary">
          <CardHeader>
            <CardTitle className="text-2xl font-bold">Submit a New Deal</CardTitle>
            <CardDescription>
              Are you a merchant? Submit your best offer and reach millions of shoppers.
            </CardDescription>
          </CardHeader>
          <form onSubmit={handleSubmit}>
            <CardContent className="space-y-4">
              <div className="grid gap-2">
                <Label htmlFor="title">Deal Title</Label>
                <Input id="title" placeholder="e.g. 50% Off Wireless Headphones" required />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="category">Category</Label>
                  <Select required>
                    <SelectTrigger>
                      <SelectValue placeholder="Select Category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="electronics">Electronics</SelectItem>
                      <SelectItem value="fashion">Fashion</SelectItem>
                      <SelectItem value="food">Food</SelectItem>
                      <SelectItem value="travel">Travel</SelectItem>
                      <SelectItem value="home">Home</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="expiry">Expiry Date</Label>
                  <Input id="expiry" type="date" required />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="original">Original Price ($)</Label>
                  <Input id="original" type="number" step="0.01" required />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="sale">Sale Price ($)</Label>
                  <Input id="sale" type="number" step="0.01" required />
                </div>
              </div>

              <div className="grid gap-2">
                <Label htmlFor="image">Product Image URL</Label>
                <Input id="image" type="url" placeholder="https://..." required />
              </div>

              <div className="grid gap-2">
                <Label htmlFor="desc">Description</Label>
                <Textarea id="desc" placeholder="Describe the deal in detail..." className="min-h-[100px]" required />
              </div>
            </CardContent>
            <CardFooter className="flex justify-between">
              <Button type="button" variant="ghost" onClick={onBack}>Cancel</Button>
              <Button type="submit" className="font-bold">SUBMIT FOR REVIEW</Button>
            </CardFooter>
          </form>
        </Card>
      </motion.div>
    </div>
  );
};