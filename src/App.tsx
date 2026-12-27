import { useMemo, useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import PartsCheck from './components/PartsCheck';
import Tabs from './components/Tabs';
import SearchBox from './components/SearchBox';
import CategoryBar from './components/CategoryBar';
import ItemList from './components/ItemList';
import BundleList from './components/BundleList';
import StoreList from './components/StoreList';
import CartBar from './components/CartBar';
import { allItems, categoryNames } from './data/all';
import { EXPECTED_ITEMS } from './data/types';
import { allBundles } from './bundles/all';
import { EXPECTED_BUNDLES } from './bundles/types';
import { allStores, cityNames } from './stores/all';
import { EXPECTED_STORES } from './stores/types';
import { findItems } from './lib/search';
import { addToCart, countCart, totalCart, type Cart } from './lib/cart';

export default function App() {
  const [tab, setTab] = useState('Products');
  const [text, setText] = useState('');
  const [cat, setCat] = useState('All');
  const [cart, setCart] = useState<Cart>({});
  const found = useMemo(() => findItems(allItems, text, cat), [text, cat]);

  return (
    <div className="page">
      <Header />
      <main>
        <PartsCheck name="Product" loaded={allItems.length} expected={EXPECTED_ITEMS} />
        <PartsCheck name="Bundle" loaded={allBundles.length} expected={EXPECTED_BUNDLES} />
        <PartsCheck name="Store" loaded={allStores.length} expected={EXPECTED_STORES} />
        <Tabs active={tab} onPick={setTab} />
        {tab === 'Bundles' ? (
          <BundleList bundles={allBundles} />
        ) : tab === 'Stores' ? (
          <StoreList stores={allStores} cities={cityNames} />
        ) : (
          <>
            <SearchBox value={text} onChange={setText} />
            <CategoryBar names={categoryNames} active={cat} onPick={setCat} />
            <ItemList items={found} onAdd={(id) => setCart((c) => addToCart(c, id))} />
          </>
        )}
      </main>
      <Footer />
      <CartBar count={countCart(cart)} total={totalCart(cart, allItems)} onClear={() => setCart({})} />
    </div>
  );
}
