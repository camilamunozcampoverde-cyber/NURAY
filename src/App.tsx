import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingCart, Plus, Minus, Send, Menu as MenuIcon, X } from 'lucide-react';
import { LifestyleSidebars, GoldenRunes, FloatingTaco, InfiniteCollage } from './components/VisualEffects';
import { MenuItem, CartItem, MenuData } from './types';

const API_URL = 'https://script.google.com/macros/s/AKfycbwsOoS3bU1vujytRDex2e7Ax-TKjAhuUtuPUwcGkdI_wrV5Ie8ZW5RHUhYb_S8Y7bPy9w/exec';

export default function App() {
  const [data, setData] = useState<MenuData | null>(null);
  const [cart, setCart] = useState<Record<string, CartItem>>({});
  const [loading, setLoading] = useState(true);
  const [isNavOpen, setIsNavOpen] = useState(false);

  useEffect(() => {
    async function fetchMenu() {
      try {
        const response = await fetch(API_URL);
        const result = await response.json();
        setData(result);
      } catch (error) {
        console.error("Error fetching menu:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchMenu();
  }, []);

  const updateQty = (name: string, change: number, price: number, img: string) => {
    setCart(prev => {
      const current = prev[name] || { name, qty: 0, price, img };
      const newQty = Math.max(0, current.qty + change);
      
      if (newQty === 0) {
        const { [name]: _, ...rest } = prev;
        return rest;
      }
      
      return {
        ...prev,
        [name]: { ...current, qty: newQty }
      };
    });
  };

  const total = useMemo(() => {
    return Object.values(cart).reduce((acc, item) => acc + (item.qty * item.price), 0);
  }, [cart]);

  const hasItems = Object.keys(cart).length > 0;

  const sendOrder = () => {
    let msg = "¡Hola Nuray! 🌙 Mi pedido:\n\n";
    Object.values(cart).forEach(item => {
      msg += `• ${item.qty}x ${item.name}\n`;
    });
    msg += `\n*Total: $${total.toFixed(2)}*`;
    window.open(`https://wa.me/593985482535?text=${encodeURIComponent(msg)}`, '_blank');
  };

  const sections = data ? Object.keys(data) : [];

  return (
    <div className="min-h-screen font-sans selection:bg-gold/30 overflow-x-hidden">
      <LifestyleSidebars />
      <FloatingTaco />
      <GoldenRunes />

      {/* Nav Toggle */}
      <button 
        onClick={() => setIsNavOpen(true)}
        className="fixed top-6 right-6 z-50 bg-white/80 backdrop-blur-md p-4 rounded-full shadow-lg border border-gold/20 group hover:bg-white transition-all shadow-gold/10"
      >
        <MenuIcon className="w-6 h-6 text-gold group-hover:scale-110 transition-transform" />
      </button>

      {/* Unified Side Drawer */}
      <AnimatePresence>
        {isNavOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsNavOpen(false)}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[60]"
            />
            <motion.div 
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 h-full w-full max-w-sm bg-white z-[70] p-12 flex flex-col gap-8 shadow-2xl overflow-y-auto"
            >
              <button 
                onClick={() => setIsNavOpen(false)} 
                className="self-end p-2 bg-cream rounded-full hover:rotate-90 transition-transform duration-300"
              >
                <X className="w-6 h-6 text-gold" />
              </button>
              
              <div className="space-y-2">
                <h3 className="font-serif text-gold text-3xl tracking-widest uppercase border-b border-gold/10 pb-4 mb-6">Explorar</h3>
                {sections.map((section, idx) => (
                  <motion.a
                    key={section}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + idx * 0.05 }}
                    href={`#${section.toLowerCase().replace(/\s+/g, '-')}`}
                    onClick={() => setIsNavOpen(false)}
                    className="block text-lg font-serif text-mystic-dark/70 hover:text-gold transition-colors py-2 border-l-2 border-transparent hover:border-gold hover:pl-4 transition-all"
                  >
                    {section}
                  </motion.a>
                ))}
                <motion.a
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + sections.length * 0.05 }}
                  href="#about-us"
                  onClick={() => setIsNavOpen(false)}
                  className="block text-lg font-serif text-mystic-dark/70 hover:text-gold transition-colors py-2 border-l-2 border-transparent hover:border-gold hover:pl-4 transition-all"
                >
                  Nosotros
                </motion.a>
              </div>

              <div className="mt-auto pt-8 border-t border-gold/10">
                <p className="text-[10px] text-gold/50 uppercase tracking-[0.2em] mb-4">Ubicación</p>
                <p className="text-xs text-mystic-dark/60 font-medium">Argentinos y García Moreno, Riobamba.</p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <div className="relative z-20 pt-20 pb-40">
        <header className="text-center mb-10 max-w-[600px] mx-auto px-4">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-serif text-6xl lg:text-7xl text-gold tracking-[0.2em] mb-2"
          >
            NURAY
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-gold uppercase tracking-[0.3em] text-xs font-semibold"
          >
            Sabor Místico & Artesanal
          </motion.p>
        </header>

        <InfiniteCollage />

        <main className="space-y-20 max-w-7xl mx-auto">
          {loading ? (
            <div className="flex flex-col items-center justify-center py-20 gap-4">
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                className="w-12 h-12 border-2 border-gold/20 border-t-gold rounded-full"
              />
              <p className="text-gold font-serif italic text-sm animate-pulse">Invocando el menú...</p>
            </div>
          ) : (
            data && Object.entries(data).map(([section, items]) => (
              <section key={section} id={section.toLowerCase().replace(/\s+/g, '-')}>
                <h2 className="font-serif text-2xl text-gold tracking-[0.1em] border-b border-gold/10 pb-4 mb-8 px-6 lg:px-12">
                  {section}
                </h2>
                <div className="flex overflow-x-auto no-scrollbar gap-6 px-6 lg:px-12 pb-8 snap-x snap-mandatory">
                  {items.map(item => (
                    <ProductCard 
                      key={item.Elemento} 
                      item={item} 
                      qty={cart[item.Elemento]?.qty || 0}
                      onUpdate={updateQty}
                    />
                  ))}
                </div>
              </section>
            ))
          )}

          <section id="about-us" className="relative max-w-[600px] mx-auto bg-white p-8 lg:p-12 rounded-[2rem] shadow-sm overflow-hidden text-center group my-12">
            <div className="absolute inset-0 bg-white/40 backdrop-blur-md flex items-center justify-center z-10">
              <div className="flex flex-col gap-4">
                <span className="font-serif text-gold border border-gold/30 px-6 py-2 bg-white/80 font-bold block min-w-[250px]">Próximamente: Conoce al Equipo</span>
                <span className="font-serif text-gold border border-gold/30 px-6 py-2 bg-white/80 font-bold block min-w-[250px]">Próximamente: Ubicación Exacta</span>
              </div>
            </div>
            <div className="relative blur-sm">
              <h2 className="font-serif text-3xl text-gold mb-6">Acerca de Nosotros</h2>
              <p className="text-mystic-dark/70 leading-relaxed text-sm lg:text-base">
                En el corazón de Riobamba, Nuray nace como un refugio de sabor místico. 
                Nuestro equipo combina técnicas artesanales con ingredientes de la tierra 
                para llevar del corazón a tu boca una experiencia única.
              </p>
              <p className="mt-8 italic text-gold font-serif">Argentinos y García Moreno, Riobamba.</p>
            </div>
          </section>
        </main>
      </div>

      {/* Fixed Cart Bar */}
      <AnimatePresence>
        {hasItems && (
          <motion.div 
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            exit={{ y: 100 }}
            className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-xl border-t border-gold/20 shadow-[0_-10px_40px_rgba(0,0,0,0.08)] z-[100] px-6 py-4"
          >
            <div className="max-w-[800px] mx-auto flex items-center justify-between gap-6">
              <div className="flex-1 flex gap-2 overflow-x-auto no-scrollbar py-1">
                {Object.values(cart).map(item => (
                  <motion.div 
                    key={item.name}
                    layoutId={`cart-${item.name}`}
                    className="relative shrink-0"
                  >
                    <img 
                      src={item.img} 
                      alt={item.name} 
                      className="w-12 h-12 rounded-xl object-cover border border-gold/10"
                    />
                    <span className="absolute -top-2 -right-2 bg-gold text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-bold shadow-md">
                      {item.qty}
                    </span>
                  </motion.div>
                ))}
              </div>

              <div className="text-right">
                <span className="block text-[0.6rem] uppercase tracking-wider text-mystic-dark/50">Total Pedido</span>
                <strong className="text-2xl text-gold font-serif">${total.toFixed(2)}</strong>
              </div>

              <button 
                onClick={sendOrder}
                className="flex items-center gap-2 bg-gold hover:bg-gold/90 text-white px-6 py-3 rounded-full font-bold text-sm tracking-wide transition-all shadow-lg shadow-gold/20 active:scale-95 transition-all"
              >
                <span>ORDENAR</span>
                <Send className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function ProductCard({ item, qty, onUpdate }: { 
  item: MenuItem, 
  qty: number, 
  onUpdate: (name: string, change: number, price: number, img: string) => void 
}) {
  const pNum = parseFloat(item.Precio.toString()) || 0;
  const imgUrl = item.Image || 'https://cdn-icons-png.flaticon.com/512/5787/5787100.png';

  return (
    <motion.div 
      layout
      className="flex flex-col shrink-0 w-[240px] lg:w-[280px] snap-start bg-white p-4 rounded-3xl shadow-sm border border-gold/5 group hover:border-gold/20 transition-all duration-300"
    >
      <img 
        src={imgUrl} 
        alt={item.Elemento} 
        loading="lazy"
        className="w-full h-44 rounded-2xl object-cover shadow-inner group-hover:scale-[1.02] transition-transform duration-500 mb-4"
        onError={(e) => (e.currentTarget.src = 'https://cdn-icons-png.flaticon.com/512/5787/5787100.png')}
      />
      
      <div className="flex-1 text-center mb-4">
        <h3 className="font-serif text-lg text-mystic-dark tracking-tight leading-tight mb-2">{item.Elemento}</h3>
        {item.Descripción && <p className="text-[0.7rem] text-mystic-dark/50 leading-tight mb-3 line-clamp-2 min-h-[2.5rem]">{item.Descripción}</p>}
        <span className="text-gold font-bold text-lg block">${pNum.toFixed(2)}</span>
      </div>

      <div className="flex items-center bg-cream/50 rounded-full p-1.5 border border-gold/10">
        <button 
          onClick={() => onUpdate(item.Elemento, -1, pNum, imgUrl)}
          className={`p-2 rounded-full transition-colors ${qty > 0 ? 'text-gold hover:bg-white active:scale-90 shadow-sm' : 'text-mystic-dark/20 cursor-not-allowed'}`}
          disabled={qty === 0}
        >
          <Minus className="w-4 h-4" />
        </button>
        <span className={`flex-1 text-center font-serif text-sm ${qty > 0 ? 'text-gold font-bold' : 'text-mystic-dark/20'}`}>
          {qty}
        </span>
        <button 
          onClick={() => onUpdate(item.Elemento, 1, pNum, imgUrl)}
          className="p-2 rounded-full text-gold hover:bg-white active:scale-90 shadow-sm transition-colors"
        >
          <Plus className="w-4 h-4" />
        </button>
      </div>
    </motion.div>
  );
}

