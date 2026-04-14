import { useState, useMemo } from 'react';
import { Toaster } from 'sonner';
import { AnimatePresence, motion } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { DealCard } from './components/DealCard';
import { Newsletter } from './components/Newsletter';
import { Footer } from './components/Footer';
import { SubmissionForm } from './components/SubmissionForm';
import { MerchantDashboard } from './components/MerchantDashboard';
import { mockDeals } from './data/mockDeals';
import { Category } from './types';
import { Tabs, TabsList, TabsTrigger } from './components/ui/tabs';
import { ArrowUpDown } from 'lucide-react';

type View = 'home' | 'dashboard' | 'submit';
type SortBy = 'Ending Soon' | 'Newest' | 'Highest Discount' | 'Price';

function App() {
  const [view, setView] = useState<View>('home');
  const [activeCategory, setActiveCategory] = useState<Category | 'All'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortBy>('Ending Soon');
  const [wishlist, setWishlist] = useState<string[]>([]);

  const filteredDeals = useMemo(() => {
    let result = [...mockDeals];

    // Category Filter
    if (activeCategory !== 'All') {
      result = result.filter(deal => deal.category === activeCategory);
    }

    // Search Filter
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(deal => 
        deal.title.toLowerCase().includes(q) || 
        deal.description.toLowerCase().includes(q)
      );
    }

    // Sorting
    switch (sortBy) {
      case 'Ending Soon':
        result.sort((a, b) => new Date(a.expiryDate).getTime() - new Date(b.expiryDate).getTime());
        break;
      case 'Newest':
        // Mocking newest by ID descending for simplicity
        result.sort((a, b) => Number(b.id) - Number(a.id));
        break;
      case 'Highest Discount':
        result.sort((a, b) => b.discountPercentage - a.discountPercentage);
        break;
      case 'Price':
        result.sort((a, b) => a.salePrice - b.salePrice);
        break;
    }

    return result;
  }, [activeCategory, searchQuery, sortBy]);

  const toggleWishlist = (id: string) => {
    setWishlist(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const renderContent = () => {
    switch (view) {
      case 'dashboard':
        return <MerchantDashboard onBack={() => setView('home')} />;
      case 'submit':
        return <SubmissionForm onBack={() => setView('home')} />;
      default:
        return (
          <>
            <Hero />
            
            <main className="container mx-auto px-4 py-12">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
                <div>
                  <h2 className="text-3xl font-black mb-2">
                    {activeCategory === 'All' ? 'Trending Deals' : `${activeCategory} Deals`}
                  </h2>
                  <p className="text-muted-foreground">
                    Showing {filteredDeals.length} hand-picked offers
                  </p>
                </div>

                <div className="flex items-center gap-4 overflow-x-auto pb-2 md:pb-0">
                  <div className="flex items-center gap-2 text-sm font-bold text-muted-foreground whitespace-nowrap">
                    <ArrowUpDown className="w-4 h-4" /> SORT BY:
                  </div>
                  <Tabs value={sortBy} onValueChange={(val) => setSortBy(val as SortBy)}>
                    <TabsList>
                      <TabsTrigger value="Ending Soon">Ending Soon</TabsTrigger>
                      <TabsTrigger value="Newest">Newest</TabsTrigger>
                      <TabsTrigger value="Highest Discount">Highest Discount</TabsTrigger>
                      <TabsTrigger value="Price">Price</TabsTrigger>
                    </TabsList>
                  </Tabs>
                </div>
              </div>

              {filteredDeals.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  <AnimatePresence mode="popLayout">
                    {filteredDeals.map((deal) => (
                      <DealCard 
                        key={deal.id} 
                        deal={deal} 
                        isWishlisted={wishlist.includes(deal.id)}
                        onToggleWishlist={toggleWishlist}
                      />
                    ))}
                  </AnimatePresence>
                </div>
              ) : (
                <div className="text-center py-20 bg-muted/30 rounded-3xl border-2 border-dashed">
                  <h3 className="text-xl font-bold mb-2">No deals found</h3>
                  <p className="text-muted-foreground">Try adjusting your filters or search terms</p>
                </div>
              )}
            </main>

            <Newsletter />
          </>
        );
    }
  };

  return (
    <div className="min-h-screen bg-background selection:bg-primary selection:text-primary-foreground">
      <Navbar 
        activeCategory={activeCategory}
        setActiveCategory={(cat) => {
          setActiveCategory(cat);
          setView('home');
        }}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        setView={setView}
      />
      
      <AnimatePresence mode="wait">
        <motion.div
          key={view}
          initial={{ opacity: 0, x: view === 'home' ? -20 : 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: view === 'home' ? 20 : -20 }}
          transition={{ duration: 0.3 }}
        >
          {renderContent()}
        </motion.div>
      </AnimatePresence>

      <Footer />
      <Toaster position="bottom-right" richColors />
    </div>
  );
}

export default App;