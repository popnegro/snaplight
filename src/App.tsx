/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { CartDrawer } from './components/CartDrawer';
import { CommercialConfigDrawer } from './components/CommercialConfigDrawer';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { OriginalReconstruction } from './components/OriginalReconstruction';
import { SearchOverlay } from './components/SearchOverlay';
import { Toast } from './components/Toast';
import { WhatsAppWidget } from './components/WhatsAppWidget';
import { useCart } from './hooks/useCart';
import { useCommercialConfig } from './hooks/useCommercialConfig';
import { usePostalCode } from './hooks/usePostalCode';
import { useRouter } from './hooks/useRouter';
import { AuditPage } from './pages/AuditPage';
import { CartPage } from './pages/CartPage';
import { GuidePage } from './pages/GuidePage';
import { HelpPage } from './pages/HelpPage';
import { HomePage } from './pages/HomePage';
import { LegalPage } from './pages/LegalPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { SearchPage } from './pages/SearchPage';
import { ShopPage } from './pages/ShopPage';
import { TestimonialsPage } from './pages/TestimonialsPage';
import type { ViewMode } from './types';

export default function App() {
  const { pathname, hash, searchParams, navigate } = useRouter();
  const commercial = useCommercialConfig();
  const shipping = usePostalCode(commercial.config);
  const cart = useCart(commercial.config.priceArs);
  const [viewMode, setViewMode] = useState<ViewMode>('redesign');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const openEditor = useCallback(() => {
    commercial.setIsEditorOpen(true);
  }, [commercial]);

  const drawerShippingLabel = commercial.config.freeShipping
    ? 'Sin cargo (simulado)'
    : commercial.config.shippingOperator.trim()
    ? commercial.config.shippingOperator.trim()
    : 'A confirmar según operador y destino';

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const handleAddToCart = useCallback(
    (productId: string, quantity = 1) => {
      cart.addItem(productId, quantity);
      setToastMessage(
        quantity === 1
          ? 'Agregaste 1 unidad de Snaplight Pool® al carrito.'
          : `Agregaste ${quantity} unidades de Snaplight Pool® al carrito.`
      );
      cart.setIsDrawerOpen(true);
    },
    [cart]
  );

  const handleOpenAudit = useCallback(() => {
    setViewMode('redesign');
    navigate('/auditoria');
  }, [navigate]);

  if (viewMode === 'original') {
    return (
      <>
        <OriginalReconstruction
          cartCount={cart.itemCount}
          onAddToCart={handleAddToCart}
          onSwitchToRedesign={() => setViewMode('redesign')}
          onOpenAudit={handleOpenAudit}
        />
        <WhatsAppWidget
          whatsapp={commercial.config.whatsapp}
          onNavigate={(to) => {
            setViewMode('redesign');
            navigate(to);
          }}
        />
        <CommercialConfigDrawer
          isOpen={commercial.isEditorOpen}
          config={commercial.config}
          configuredCount={commercial.configuredCount}
          onClose={() => commercial.setIsEditorOpen(false)}
          onChange={commercial.updateConfig}
          onReset={commercial.resetConfig}
        />
        <CartDrawer
          isOpen={cart.isDrawerOpen}
          config={commercial.config}
          items={cart.detailedItems}
          subtotal={cart.subtotal}
          itemCount={cart.itemCount}
          postalCode={shipping.postalCode}
          selectedMethodId={shipping.selectedMethodId}
          selectedShippingOption={shipping.selectedOption}
          shippingLabel={drawerShippingLabel}
          onPostalCodeChange={shipping.setPostalCode}
          onMethodChange={shipping.setSelectedMethodId}
          onOpenEditor={openEditor}
          onClose={() => cart.setIsDrawerOpen(false)}
          onUpdateQty={cart.updateQuantity}
          onRemove={cart.removeItem}
          onNavigate={(to) => {
            setViewMode('redesign');
            navigate(to);
          }}
        />
        <Toast message={toastMessage} onDismiss={() => setToastMessage(null)} />
      </>
    );
  }

  const renderPage = () => {
    if (pathname === '/' || pathname === '') {
      return (
        <HomePage
          config={commercial.config}
          onNavigate={navigate}
          onAddToCart={(id) => handleAddToCart(id, 1)}
        />
      );
    }

    if (pathname === '/tienda') {
      return (
        <ShopPage
          config={commercial.config}
          onNavigate={navigate}
          onAddToCart={(id) => handleAddToCart(id, 1)}
        />
      );
    }

    if (pathname.startsWith('/producto/')) {
      const slug = pathname.replace('/producto/', '');
      return (
        <ProductDetailPage
          slug={slug}
          config={commercial.config}
          postalCode={shipping.postalCode}
          selectedMethodId={shipping.selectedMethodId}
          onPostalCodeChange={shipping.setPostalCode}
          onMethodChange={shipping.setSelectedMethodId}
          onOpenEditor={openEditor}
          onNavigate={navigate}
          onAddToCart={handleAddToCart}
        />
      );
    }

    if (pathname === '/carrito') {
      return (
        <CartPage
          config={commercial.config}
          postalCode={shipping.postalCode}
          selectedMethodId={shipping.selectedMethodId}
          selectedShippingOption={shipping.selectedOption}
          onPostalCodeChange={shipping.setPostalCode}
          onMethodChange={shipping.setSelectedMethodId}
          onOpenEditor={openEditor}
          items={cart.detailedItems}
          subtotal={cart.subtotal}
          itemCount={cart.itemCount}
          onUpdateQty={cart.updateQuantity}
          onRemove={cart.removeItem}
          onClear={cart.clearCart}
          onNavigate={navigate}
        />
      );
    }

    if (pathname === '/buscar') {
      return (
        <SearchPage
          config={commercial.config}
          initialQuery={searchParams.get('q') ?? ''}
          onNavigate={navigate}
          onAddToCart={(id) => handleAddToCart(id, 1)}
        />
      );
    }

    if (pathname === '/guia') {
      return <GuidePage onNavigate={navigate} />;
    }

    if (pathname === '/testimonios') {
      return <TestimonialsPage onNavigate={navigate} />;
    }

    if (pathname === '/ayuda') {
      return (
        <HelpPage
          config={commercial.config}
          onNavigate={navigate}
        />
      );
    }

    if (pathname.startsWith('/legales/')) {
      const slug = pathname.replace('/legales/', '');
      return <LegalPage slug={slug} onNavigate={navigate} />;
    }

    if (pathname === '/auditoria') {
      return (
        <AuditPage
          configuredCount={commercial.configuredCount}
          onOpenEditor={openEditor}
          onSwitchToOriginal={() => setViewMode('original')}
          onNavigate={navigate}
        />
      );
    }

    return (
      <HomePage
        config={commercial.config}
        onNavigate={navigate}
        onAddToCart={(id) => handleAddToCart(id, 1)}
      />
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-ink-700">
      <Header
        currentPath={pathname}
        currentHash={hash}
        cartCount={cart.itemCount}
        onNavigate={navigate}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenCart={() => cart.setIsDrawerOpen(true)}
        onSwitchToOriginal={() => setViewMode('original')}
      />

      <div className="flex-1">{renderPage()}</div>

      <Footer
        config={commercial.config}
        onNavigate={navigate}
        onSwitchToOriginal={() => setViewMode('original')}
      />

      <CartDrawer
        isOpen={cart.isDrawerOpen}
        config={commercial.config}
        items={cart.detailedItems}
        subtotal={cart.subtotal}
        itemCount={cart.itemCount}
        postalCode={shipping.postalCode}
        selectedMethodId={shipping.selectedMethodId}
        selectedShippingOption={shipping.selectedOption}
        shippingLabel={drawerShippingLabel}
        onPostalCodeChange={shipping.setPostalCode}
        onMethodChange={shipping.setSelectedMethodId}
        onOpenEditor={openEditor}
        onClose={() => cart.setIsDrawerOpen(false)}
        onUpdateQty={cart.updateQuantity}
        onRemove={cart.removeItem}
        onNavigate={navigate}
      />

      <SearchOverlay
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onNavigate={navigate}
      />

      <CommercialConfigDrawer
        isOpen={commercial.isEditorOpen}
        config={commercial.config}
        configuredCount={commercial.configuredCount}
        onClose={() => commercial.setIsEditorOpen(false)}
        onChange={commercial.updateConfig}
        onReset={commercial.resetConfig}
      />

      <WhatsAppWidget
        whatsapp={commercial.config.whatsapp}
        onNavigate={navigate}
        raiseForMobileBuyBar={pathname.startsWith('/producto/')}
      />

      <Toast message={toastMessage} onDismiss={() => setToastMessage(null)} />
    </div>
  );
}
