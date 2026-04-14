import React from 'react';
import { motion } from 'framer-motion';
import { Heart, ExternalLink, Flame } from 'lucide-react';
import { Deal } from '../types';
import { CountdownTimer } from './CountdownTimer';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Card, CardContent, CardFooter } from './ui/card';
import { toast } from 'sonner';

interface DealCardProps {
  deal: Deal;
  isWishlisted: boolean;
  onToggleWishlist: (id: string) => void;
}

export const DealCard: React.FC<DealCardProps> = ({ deal, isWishlisted, onToggleWishlist }) => {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.3 }}
    >
      <Card className="overflow-hidden h-full flex flex-col group relative">
        {deal.isHot && (
          <Badge className="absolute top-3 left-3 z-10 bg-orange-600 hover:bg-orange-700 gap-1">
            <Flame className="w-3 h-3" /> HOT DEAL
          </Badge>
        )}
        
        <button
          onClick={() => {
            onToggleWishlist(deal.id);
            toast.success(isWishlisted ? 'Removed from wishlist' : 'Added to wishlist');
          }}
          className={`absolute top-3 right-3 z-10 p-2 rounded-full transition-colors ${
            isWishlisted ? 'bg-red-50 text-red-600' : 'bg-black/20 text-white hover:bg-black/40'
          }`}
        >
          <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-current' : ''}`} />
        </button>

        <div className="relative aspect-[4/3] overflow-hidden">
          <img
            src={deal.imageUrl}
            alt={deal.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute bottom-3 left-3">
            <Badge variant="destructive" className="text-lg font-bold px-3 py-1">
              {deal.discountPercentage}% OFF
            </Badge>
          </div>
        </div>

        <CardContent className="p-4 flex-grow">
          <div className="flex justify-between items-start mb-2">
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              {deal.category}
            </span>
            <CountdownTimer expiryDate={deal.expiryDate} />
          </div>
          
          <h3 className="text-lg font-bold line-clamp-2 mb-2 group-hover:text-primary transition-colors">
            {deal.title}
          </h3>
          
          <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
            {deal.description}
          </p>

          <div className="flex items-baseline gap-2 mt-auto">
            <span className="text-2xl font-bold text-primary">${deal.salePrice}</span>
            <span className="text-sm text-muted-foreground line-through">${deal.originalPrice}</span>
          </div>
        </CardContent>

        <CardFooter className="p-4 pt-0">
          <Button 
            className="w-full font-bold h-11" 
            onClick={() => toast.success('Coupon claimed successfully!')}
          >
            GET DEAL <ExternalLink className="w-4 h-4 ml-2" />
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );
};