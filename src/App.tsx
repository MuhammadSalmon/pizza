/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  Header 
} from './components/Header';
import { 
  StoriesBar 
} from './components/StoriesBar';
import { 
  StoryModal 
} from './components/StoryModal';

import { 
  QuickFilterBar 
} from './components/QuickFilterBar';
import { 
  ProductCard 
} from './components/ProductCard';
import { 
  PizzaConfiguratorModal 
} from './components/PizzaConfiguratorModal';
import { 
  HalfAndHalfModal 
} from './components/HalfAndHalfModal';
import { 
  ComboConfiguratorModal 
} from './components/ComboConfiguratorModal';
import { 
  CartDrawer 
} from './components/CartDrawer';
import { 
  CheckoutModal 
} from './components/CheckoutModal';
import { 
  OrderTrackerModal 
} from './components/OrderTrackerModal';
import { 
  LiveKitchenModal 
} from './components/LiveKitchenModal';
import { 
  RestaurantLocatorModal 
} from './components/RestaurantLocatorModal';
import { 
  UserProfileModal 
} from './components/UserProfileModal';
import { 
  HalalCertificateModal 
} from './components/HalalCertificateModal';
import { 
  Footer 
} from './components/Footer';

import { 
  MenuItem, 
  CategoryId, 
  CartItem, 
  PromoCode, 
  Order, 
  DodoStory, 
  UserProfile, 
  PizzaSize, 
  DoughType, 
  CrustType, 
  ExtraTopping,
  RestaurantLocation
} from './types';
import { MENU_ITEMS, CATEGORIES, PROMO_CODES } from './data/menuData';
import { DUSHANBE_RESTAURANTS } from './data/restaurantsData';
import { Sparkles, ShoppingBag, Check } from 'lucide-react';

export default function App() {
  // App state
  const [selectedCity, setSelectedCity] = React.useState<string>('Душанбе');
  const [deliveryType, setDeliveryType] = React.useState<'delivery' | 'pickup'>('delivery');
  const [activeCategory, setActiveCategory] = React.useState<CategoryId>('pizzas');
  const [searchQuery, setSearchQuery] = React.useState<string>('');
  const [selectedTag, setSelectedTag] = React.useState<string | null>(null);
  const [lang, setLang] = React.useState<'ru' | 'tj' | 'en'>('ru');

  // Cart & Promo & Loyalty state
  const [cartItems, setCartItems] = React.useState<CartItem[]>(() => {
    // Initial demo item so cart is ready to explore
    const initialPizza = MENU_ITEMS.find((i) => i.id === 'pizza-dodo')!;
    return [
      {
        cartItemId: 'initial-papa-pizza',
        item: initialPizza,
        quantity: 1,
        options: {
          size: 30,
          dough: 'traditional',
          crust: 'cheese',
          crustPrice: 14,
        },
        totalUnitPrice: 65 + 14,
      },
    ];
  });
  const [appliedPromo, setAppliedPromo] = React.useState<PromoCode | null>(null);
  const [useCoins, setUseCoins] = React.useState<boolean>(false);

  // User Profile
  const [userProfile, setUserProfile] = React.useState<UserProfile>({
    name: 'Сомон Саидов',
    phone: '+992 90 444 33 22',
    dodoCoins: 85,
    savedAddresses: [
      { id: 'a1', title: 'Дом', fullAddress: 'г. Душанбе, пр. Рудаки, д. 42, кв. 18' },
      { id: 'a2', title: 'Офис', fullAddress: 'г. Душанбе, ул. Айни, д. 21 (Бизнес-центр)' },
    ],
    referralCode: 'PAPA-TJ-889',
  });

  // Orders history & active tracker
  const [ordersHistory, setOrdersHistory] = React.useState<Order[]>([
    {
      id: 'TJ-498210',
      createdAt: 'Вчера, 19:40',
      status: 'delivered',
      items: [
        {
          cartItemId: 'h1',
          item: MENU_ITEMS.find((i) => i.id === 'pizza-pepperoni-fresh')!,
          quantity: 2,
          totalUnitPrice: 52,
        },
      ],
      subtotal: 104,
      discount: 0,
      coinsSpent: 10,
      coinsEarned: 5,
      deliveryFee: 0,
      total: 94,
      deliveryType: 'delivery',
      customer: { name: 'Сомон', phone: '+992 90 444 33 22' },
      paymentMethod: 'cash',
      estimatedMinutes: 0,
    },
  ]);
  const [activeTrackingOrder, setActiveTrackingOrder] = React.useState<Order | null>(null);

  // Modals state
  const [isCartOpen, setIsCartOpen] = React.useState<boolean>(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = React.useState<boolean>(false);
  const [isTrackerOpen, setIsTrackerOpen] = React.useState<boolean>(false);
  const [activeStory, setActiveStory] = React.useState<DodoStory | null>(null);
  const [selectedPizzaForModal, setSelectedPizzaForModal] = React.useState<MenuItem | null>(null);
  const [isHalfModalOpen, setIsHalfModalOpen] = React.useState<boolean>(false);
  const [selectedComboForModal, setSelectedComboForModal] = React.useState<MenuItem | null>(null);
  const [isKitchenCamOpen, setIsKitchenCamOpen] = React.useState<boolean>(false);
  const [isLocationsOpen, setIsLocationsOpen] = React.useState<boolean>(false);
  const [isProfileOpen, setIsProfileOpen] = React.useState<boolean>(false);
  const [isHalalInfoOpen, setIsHalalInfoOpen] = React.useState<boolean>(false);

  // Toast feedback
  const [toastMessage, setToastMessage] = React.useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 2800);
  };

  // Cart calculations
  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const cartSubtotal = cartItems.reduce((acc, item) => acc + item.totalUnitPrice * item.quantity, 0);

  let discountAmount = 0;
  if (appliedPromo) {
    if (appliedPromo.discountType === 'percentage') {
      discountAmount = Math.round((cartSubtotal * appliedPromo.value) / 100);
    } else if (appliedPromo.discountType === 'fixed') {
      discountAmount = Math.min(cartSubtotal, appliedPromo.value);
    }
  }

  const maxCoinsToSpend = Math.min(userProfile.dodoCoins, Math.max(0, cartSubtotal - discountAmount - 10));
  const coinsDiscount = useCoins ? maxCoinsToSpend : 0;
  const deliveryFee = cartSubtotal >= 50 ? 0 : 10;
  const cartFinalTotal = Math.max(0, cartSubtotal - discountAmount - coinsDiscount + deliveryFee);

  // Cart Handlers
  const handleAddToCartPizza = (
    item: MenuItem,
    size: PizzaSize,
    dough: DoughType,
    crust: CrustType,
    crustPrice: number,
    removedIngredients: string[],
    addedToppings: ExtraTopping[],
    totalPrice: number
  ) => {
    const cartItemId = `pizza-${item.id}-${size}-${dough}-${crust}-${addedToppings.map((t) => t.id).join('-')}-${removedIngredients.join('-')}-${Date.now()}`;
    const newCartItem: CartItem = {
      cartItemId,
      item,
      quantity: 1,
      options: {
        size,
        dough,
        crust,
        crustPrice,
        removedIngredients,
        addedToppings,
      },
      totalUnitPrice: totalPrice,
    };

    setCartItems((prev) => [...prev, newCartItem]);
    showToast(`«${item.name}» добавлена в корзину!`);
  };

  const handleAddToCartHalfAndHalf = (
    item: MenuItem,
    size: PizzaSize,
    dough: DoughType,
    crust: CrustType,
    crustPrice: number,
    leftHalf: MenuItem,
    rightHalf: MenuItem,
    totalPrice: number
  ) => {
    const cartItemId = `half-${leftHalf.id}-${rightHalf.id}-${size}-${crust}-${Date.now()}`;
    const newCartItem: CartItem = {
      cartItemId,
      item,
      quantity: 1,
      options: {
        size,
        dough,
        crust,
        crustPrice,
        halfAndHalf: {
          left: { id: leftHalf.id, name: leftHalf.name, image: leftHalf.image },
          right: { id: rightHalf.id, name: rightHalf.name, image: rightHalf.image },
        },
      },
      totalUnitPrice: totalPrice,
    };

    setCartItems((prev) => [...prev, newCartItem]);
    showToast(`Пицца из двух половин добавлена!`);
  };

  const handleAddToCartCombo = (comboItem: MenuItem, selections: string[], totalPrice: number) => {
    const cartItemId = `combo-${comboItem.id}-${Date.now()}`;
    const newCartItem: CartItem = {
      cartItemId,
      item: comboItem,
      quantity: 1,
      totalUnitPrice: totalPrice,
    };

    setCartItems((prev) => [...prev, newCartItem]);
    showToast(`Набор «${comboItem.name}» добавлен!`);
  };

  const handleQuickAdd = (item: MenuItem) => {
    if (item.isPizza || item.isCustomHalf) {
      if (item.isCustomHalf) {
        setIsHalfModalOpen(true);
      } else {
        setSelectedPizzaForModal(item);
      }
      return;
    }

    if (item.comboItemsCount) {
      setSelectedComboForModal(item);
      return;
    }

    // Direct add for snacks, desserts, drinks, sauces, merch
    const existingIndex = cartItems.findIndex(
      (c) => c.item.id === item.id && (!c.options || !c.options.size)
    );

    if (existingIndex > -1) {
      setCartItems((prev) => {
        const copy = [...prev];
        copy[existingIndex].quantity += 1;
        return copy;
      });
    } else {
      const newCartItem: CartItem = {
        cartItemId: `${item.id}-${Date.now()}`,
        item,
        quantity: 1,
        totalUnitPrice: item.price,
      };
      setCartItems((prev) => [...prev, newCartItem]);
    }

    showToast(`«${item.name}» добавлен в корзину!`);
  };

  const handleUpdateCartQuantity = (cartItemId: string, newQuantity: number) => {
    if (newQuantity <= 0) {
      setCartItems((prev) => prev.filter((i) => i.cartItemId !== cartItemId));
    } else {
      setCartItems((prev) =>
        prev.map((i) => (i.cartItemId === cartItemId ? { ...i, quantity: newQuantity } : i))
      );
    }
  };

  const handleRemoveCartItem = (cartItemId: string) => {
    setCartItems((prev) => prev.filter((i) => i.cartItemId !== cartItemId));
  };

  const handleApplyPromo = (code: string) => {
    const found = PROMO_CODES.find((p) => p.code.toUpperCase() === code.toUpperCase());
    if (!found) {
      return { success: false, message: 'Неверный промокод. Попробуйте DODO20 или DUSHANBE' };
    }
    if (cartSubtotal < found.minOrderAmount) {
      return {
        success: false,
        message: `Промокод действует при заказе от ${found.minOrderAmount} сомони`,
      };
    }
    setAppliedPromo(found);
    showToast(`Промокод ${found.code} успешно применен!`);
    return { success: true, message: 'Промокод применен' };
  };

  const handleOrderPlaced = (newOrder: Order) => {
    setCartItems([]);
    setAppliedPromo(null);
    setUseCoins(false);
    setUserProfile((prev) => ({
      ...prev,
      dodoCoins: prev.dodoCoins - newOrder.coinsSpent + newOrder.coinsEarned,
    }));
    setOrdersHistory((prev) => [newOrder, ...prev]);
    setIsCheckoutOpen(false);
    setIsCartOpen(false);
    setActiveTrackingOrder(newOrder);
    setIsTrackerOpen(true);
  };

  const handleReorder = (pastOrder: Order) => {
    setCartItems([...pastOrder.items]);
    setIsCartOpen(true);
    showToast('Товары из прошлого заказа добавлены в корзину!');
  };

  const handleSelectCategory = (catId: CategoryId) => {
    setActiveCategory(catId);
    const elem = document.getElementById(`section-${catId}`);
    if (elem) {
      const yOffset = -90;
      const y = elem.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  // Filter items by Search and Tags
  const filteredItems = MENU_ITEMS.filter((item) => {
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchName = item.name.toLowerCase().includes(q) || (item.nameTj && item.nameTj.toLowerCase().includes(q));
      const matchDesc = item.description.toLowerCase().includes(q) || (item.descriptionTj && item.descriptionTj.toLowerCase().includes(q));
      if (!matchName && !matchDesc) return false;
    }
    if (selectedTag) {
      if (!item.tags.includes(selectedTag as any)) return false;
    }
    return true;
  });

  return (
    <div className="min-h-screen bg-[#F3F3F7] flex flex-col font-['Plus_Jakarta_Sans',sans-serif]">
      {/* Toast notification banner */}
      {toastMessage && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 px-5 py-3 rounded-2xl bg-gray-900/95 text-white font-bold text-xs sm:text-sm shadow-2xl backdrop-blur-md flex items-center space-x-2 animate-in fade-in slide-in-from-top-3">
          <span className="w-2 h-2 rounded-full bg-[#FF6900]"></span>
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Main Header */}
      <Header
        cartCount={cartCount}
        cartTotal={cartFinalTotal}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenProfile={() => setIsProfileOpen(true)}
        onOpenLocations={() => setIsLocationsOpen(true)}
        onOpenKitchenCam={() => setIsKitchenCamOpen(true)}
        onOpenHalalInfo={() => setIsHalalInfoOpen(true)}
        onOpenHalfAndHalf={() => setIsHalfModalOpen(true)}
        activeCategory={activeCategory}
        onSelectCategory={handleSelectCategory}
        deliveryType={deliveryType}
        onToggleDeliveryType={setDeliveryType}
        selectedCity={selectedCity}
        onSelectCity={setSelectedCity}
        lang={lang}
        onToggleLang={setLang}
        userCoins={userProfile.dodoCoins}
      />

      {/* Stories Bar */}
      <StoriesBar
        onSelectStory={(story) => {
          setActiveStory(story);
        }}
      />

      {/* Quick Filter Bar & Search */}
      <QuickFilterBar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        selectedTag={selectedTag}
        onSelectTag={setSelectedTag}
        totalResultsCount={filteredItems.length}
      />

      {/* MAIN MENU CATALOG SECTIONS */}
      <main className="max-w-7xl mx-auto px-4 py-6 w-full flex-1 space-y-12">
        {CATEGORIES.map((cat) => {
          const itemsInCategory = filteredItems.filter((i) => i.category === cat.id);
          if (itemsInCategory.length === 0) return null;

          return (
            <section key={cat.id} id={`section-${cat.id}`} className="space-y-4 scroll-mt-24">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <span className="text-2xl">{cat.icon}</span>
                  <h2 className="text-2xl sm:text-3xl font-black text-gray-950 tracking-tight">
                    {lang === 'tj' ? cat.nameTj : cat.name}
                  </h2>
                </div>
                <span className="text-xs font-bold text-gray-400">
                  {itemsInCategory.length} позиций
                </span>
              </div>

              {/* Products Grid: 3-cols on mobile for Pizzas, 2-cols for other categories */}
              <div className={`grid gap-2 sm:gap-6 ${
                cat.id === 'pizzas'
                  ? 'grid-cols-3 sm:grid-cols-3 lg:grid-cols-4'
                  : 'grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'
              }`}>
                {itemsInCategory.map((item) => (
                  <ProductCard
                    key={item.id}
                    item={item}
                    onSelect={(selected) => {
                      if (selected.isCustomHalf) {
                        setIsHalfModalOpen(true);
                      } else if (selected.isPizza) {
                        setSelectedPizzaForModal(selected);
                      } else if (selected.comboItemsCount) {
                        setSelectedComboForModal(selected);
                      } else {
                        handleQuickAdd(selected);
                      }
                    }}
                    lang={lang}
                  />
                ))}
              </div>
            </section>
          );
        })}
      </main>

      {/* Floating Bottom Cart Button on Mobile (Screenshot 14 style) */}
      {cartCount > 0 && !isCartOpen && (
        <button
          id="mobile-floating-cart-btn"
          onClick={() => setIsCartOpen(true)}
          className="sm:hidden fixed bottom-5 right-4 z-40 bg-[#FF6900] text-white px-4 py-3 rounded-full shadow-2xl flex items-center space-x-2.5 active:scale-95 transition-all border border-white/20 animate-in slide-in-from-bottom-4"
        >
          <div className="relative">
            <span className="text-base">🍕</span>
            <span className="absolute -top-1.5 -right-2 bg-white text-[#FF6900] font-black text-[10px] w-4 h-4 rounded-full flex items-center justify-center shadow-xs">
              {cartCount}
            </span>
          </div>
          <span className="font-black text-sm tracking-tight">
            {cartFinalTotal.toFixed(2).replace('.', ',')} с
          </span>
        </button>
      )}

      {/* Active Floating Order Tracker pill if an order is in progress */}
      {activeTrackingOrder && !isTrackerOpen && (
        <button
          onClick={() => setIsTrackerOpen(true)}
          className="fixed bottom-6 left-4 sm:left-auto sm:right-6 z-40 bg-gray-900 text-white px-5 py-3.5 rounded-full shadow-2xl flex items-center space-x-3 hover:scale-105 transition-transform border border-orange-500/40"
        >
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-[#FF6900]"></span>
          </span>
          <div className="text-left text-xs">
            <span className="font-extrabold text-[#FF6900] block">
              Заказ #{activeTrackingOrder.id}
            </span>
            <span className="text-gray-300 font-medium">Готовится • Нажмите для отслеживания</span>
          </div>
        </button>
      )}

      {/* Footer */}
      <Footer
        onOpenHalalInfo={() => setIsHalalInfoOpen(true)}
        onOpenKitchenCam={() => setIsKitchenCamOpen(true)}
        onOpenLocations={() => setIsLocationsOpen(true)}
      />

      {/* MODALS */}
      {/* 1. Pizza Customizer Modal */}
      <PizzaConfiguratorModal
        item={selectedPizzaForModal}
        onClose={() => setSelectedPizzaForModal(null)}
        onAddToCart={handleAddToCartPizza}
        lang={lang}
      />

      {/* 2. Half-and-Half Customizer Modal */}
      <HalfAndHalfModal
        isOpen={isHalfModalOpen}
        onClose={() => setIsHalfModalOpen(false)}
        onAddToCart={handleAddToCartHalfAndHalf}
        lang={lang}
      />

      {/* 3. Combo Configurator Modal */}
      <ComboConfiguratorModal
        item={selectedComboForModal}
        onClose={() => setSelectedComboForModal(null)}
        onAddToCart={handleAddToCartCombo}
      />

      {/* 4. Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        onQuickAddItem={handleQuickAdd}
        onProceedToCheckout={() => {
          setIsCartOpen(false);
          setIsCheckoutOpen(true);
        }}
        appliedPromo={appliedPromo}
        onApplyPromo={handleApplyPromo}
        onRemovePromo={() => setAppliedPromo(null)}
        userCoins={userProfile.dodoCoins}
        useCoins={useCoins}
        onToggleUseCoins={setUseCoins}
        lang={lang}
      />

      {/* 5. Checkout Modal */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        items={cartItems}
        subtotal={cartSubtotal}
        discount={discountAmount}
        coinsDiscount={coinsDiscount}
        deliveryFee={deliveryFee}
        finalTotal={cartFinalTotal}
        onOrderPlaced={handleOrderPlaced}
        selectedCity={selectedCity}
      />

      {/* 6. Live Order Tracker Modal */}
      <OrderTrackerModal
        order={activeTrackingOrder}
        onClose={() => setIsTrackerOpen(false)}
        onOpenKitchenCam={() => {
          setIsTrackerOpen(false);
          setIsKitchenCamOpen(true);
        }}
      />

      {/* 7. Stories Viewer Modal */}
      <StoryModal
        story={activeStory}
        onClose={() => setActiveStory(null)}
        onAction={(action) => {
          if (action === 'halal') setIsHalalInfoOpen(true);
          if (action === 'webcam') setIsKitchenCamOpen(true);
          if (action === 'coins') setIsProfileOpen(true);
          if (action === 'combo') handleSelectCategory('combos');
          if (action === 'menu') handleSelectCategory('pizzas');
        }}
      />

      {/* 8. Live Kitchen Webcam Modal */}
      <LiveKitchenModal
        isOpen={isKitchenCamOpen}
        onClose={() => setIsKitchenCamOpen(false)}
      />

      {/* 9. Pizzeria Locations Modal */}
      <RestaurantLocatorModal
        isOpen={isLocationsOpen}
        onClose={() => setIsLocationsOpen(false)}
        onSelectForPickup={(resto) => {
          setDeliveryType('pickup');
          showToast(`Выбран самовывоз из «${resto.name}»`);
        }}
      />

      {/* 10. User Profile Modal */}
      <UserProfileModal
        isOpen={isProfileOpen}
        onClose={() => setIsProfileOpen(false)}
        user={userProfile}
        ordersHistory={ordersHistory}
        onReorder={handleReorder}
      />

      {/* 11. Halal Certificate Modal */}
      <HalalCertificateModal
        isOpen={isHalalInfoOpen}
        onClose={() => setIsHalalInfoOpen(false)}
      />
    </div>
  );
}
