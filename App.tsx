
import React, { useState } from 'react';
import Header from './components/Header';
import SearchBar from './components/SearchBar';
import SpecialOffer from './components/SpecialOffer';
import CategoryList from './components/CategoryList';
import TopDeals from './components/TopDeals';
import BottomNav from './components/BottomNav';
import NotificationPage from './components/NotificationPage';
import WishlistPage from './components/WishlistPage';
import SpecialOffersPage from './components/SpecialOffersPage';
import MostPopularPage from './components/MostPopularPage';
import SearchPage from './components/SearchPage';
import CategoryProductsPage from './components/CategoryProductsPage';
import ProductDetailPage from './components/ProductDetailPage';
import { Product } from './types';

type ViewState = 'HOME' | 'NOTIFICATION' | 'WISHLIST' | 'SPECIAL_OFFERS' | 'MOST_POPULAR' | 'SEARCH' | 'CATEGORY_PRODUCTS' | 'PRODUCT_DETAIL';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>('HOME');
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const handleCategoryClick = (categoryName: string) => {
    setSelectedCategory(categoryName);
    setCurrentView('CATEGORY_PRODUCTS');
  };

  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
    setCurrentView('PRODUCT_DETAIL');
  };

  const renderContent = () => {
    switch (currentView) {
      case 'NOTIFICATION':
        return <NotificationPage onBack={() => setCurrentView('HOME')} />;
      case 'WISHLIST':
        return <WishlistPage onBack={() => setCurrentView('HOME')} onProductClick={handleProductClick} />;
      case 'SPECIAL_OFFERS':
        return <SpecialOffersPage onBack={() => setCurrentView('HOME')} />;
      case 'MOST_POPULAR':
        return <MostPopularPage onBack={() => setCurrentView('HOME')} onProductClick={handleProductClick} />;
      case 'SEARCH':
        return <SearchPage onBack={() => setCurrentView('HOME')} onProductClick={handleProductClick} />;
      case 'CATEGORY_PRODUCTS':
        return <CategoryProductsPage categoryName={selectedCategory} onBack={() => setCurrentView('HOME')} onProductClick={handleProductClick} />;
      case 'PRODUCT_DETAIL':
        return selectedProduct ? (
            <ProductDetailPage product={selectedProduct} onBack={() => setCurrentView('HOME')} />
        ) : null;
      case 'HOME':
      default:
        return (
          <>
            {/* Scrollable Content Area */}
            <div className="h-full overflow-y-auto no-scrollbar pb-24">
              <Header 
                onNotificationClick={() => setCurrentView('NOTIFICATION')} 
                onWishlistClick={() => setCurrentView('WISHLIST')}
              />
              <SearchBar onClick={() => setCurrentView('SEARCH')} />
              <SpecialOffer onSeeAllClick={() => setCurrentView('SPECIAL_OFFERS')} />
              <CategoryList onCategoryClick={handleCategoryClick} />
              <TopDeals onSeeAllClick={() => setCurrentView('MOST_POPULAR')} onProductClick={handleProductClick} />
            </div>

            {/* Sticky Bottom Navigation - Only visible on Home */}
            <BottomNav />
          </>
        );
    }
  };

  return (
    <div className="flex justify-center min-h-screen bg-gray-100 font-sans">
      {/* Mobile Device Wrapper */}
      <div className="w-full max-w-[430px] h-full min-h-screen bg-white shadow-2xl relative overflow-hidden">
        {renderContent()}
      </div>
    </div>
  );
};

export default App;
