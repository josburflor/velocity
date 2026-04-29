import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Menu, 
  ShoppingBag, 
  Home as HomeIcon, 
  Zap, 
  ShoppingCart, 
  User, 
  Lock, 
  X, 
  MoveRight,
  Plus,
  Minus,
  Star,
  CheckCircle2,
  Truck,
  ShieldCheck
} from 'lucide-react';
import { Product, CartItem, View } from './types';
import { PRODUCTS } from './constants';

export default function App() {
  const [activeView, setActiveView] = useState<View>('home');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(PRODUCTS[0]);

  const addToCart = (product: Product, size: string) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id && item.selectedSize === size);
      if (existing) {
        return prev.map(item => 
          item.id === product.id && item.selectedSize === size 
            ? { ...item, quantity: item.quantity + 1 } 
            : item
        );
      }
      return [...prev, { ...product, quantity: 1, selectedSize: size, selectedColor: 'Original' }];
    });
  };

  const removeFromCart = (id: string, size: string) => {
    setCart(prev => prev.filter(item => !(item.id === id && item.selectedSize === size)));
  };

  const updateQuantity = (id: string, size: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id && item.selectedSize === size) {
        return { ...item, quantity: Math.max(1, item.quantity + delta) };
      }
      return item;
    }));
  };

  const subtotal = useMemo(() => cart.reduce((sum, item) => sum + item.price * item.quantity, 0), [cart]);

  return (
    <div className="min-h-screen bg-black overflow-x-hidden flex flex-col">
      {/* Header */}
      <header className="fixed top-0 w-full z-50 bg-black/80 backdrop-blur-2xl border-b border-surface-border flex justify-between items-center px-6 h-16">
        <button onClick={() => setActiveView('home')} className="text-primary-lime hover:opacity-80 transition-opacity">
          <Menu size={24} />
        </button>
        <div 
          onClick={() => setActiveView('home')}
          className="text-2xl font-lexend font-black italic text-primary-lime cursor-pointer tracking-widest uppercase"
        >
          VELOCITY
        </div>
        <button onClick={() => setActiveView('cart')} className="text-primary-lime hover:opacity-80 transition-opacity relative">
          <ShoppingBag size={24} />
          {cart.length > 0 && (
            <span className="absolute -top-1 -right-1 bg-white text-black text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
              {cart.reduce((a, b) => a + b.quantity, 0)}
            </span>
          )}
        </button>
      </header>

      {/* Main Content */}
      <main className="flex-grow pt-16 pb-24">
        <AnimatePresence mode="wait">
          {activeView === 'home' && (
            <motion.div
              key="home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <HomeSection onShop={() => setActiveView('shop')} />
            </motion.div>
          )}

          {activeView === 'shop' && (
            <motion.div
              key="shop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <ShopSection onSelectProduct={(p) => { setSelectedProduct(p); setActiveView('product'); }} />
            </motion.div>
          )}

          {activeView === 'product' && selectedProduct && (
            <motion.div
              key="product"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <ProductDetails 
                product={selectedProduct} 
                onAddToCart={(size) => { addToCart(selectedProduct, size); setActiveView('cart'); }} 
              />
            </motion.div>
          )}

          {activeView === 'cart' && (
            <motion.div
              key="cart"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
            >
              <CartSection 
                cart={cart} 
                onRemove={removeFromCart} 
                onUpdateQty={updateQuantity}
                subtotal={subtotal}
                onCheckout={() => setActiveView('checkout')}
              />
            </motion.div>
          )}

          {activeView === 'checkout' && (
            <motion.div
              key="checkout"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <CheckoutSection subtotal={subtotal} onBack={() => setActiveView('cart')} onHome={() => setActiveView('home')} />
            </motion.div>
          )}

          {activeView === 'profile' && (
            <motion.div
              key="profile"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <ProfileSection />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Bottom Nav */}
      <nav className="fixed bottom-0 w-full z-50 glass-nav flex justify-around items-center h-20 pb-safe px-4">
        <NavButton active={activeView === 'home'} icon={<HomeIcon size={24} />} label="INICIO" onClick={() => setActiveView('home')} />
        <NavButton active={activeView === 'shop' || activeView === 'product'} icon={<Zap size={24} />} label="TIENDA" onClick={() => setActiveView('shop')} />
        <NavButton active={activeView === 'cart'} icon={<ShoppingCart size={24} />} label="CARRITO" onClick={() => setActiveView('cart')} />
        <NavButton active={activeView === 'profile'} icon={<User size={24} />} label="PERFIL" onClick={() => setActiveView('profile')} />
      </nav>
    </div>
  );
}

function NavButton({ active, icon, label, onClick }: { active: boolean, icon: React.ReactNode, label: string, onClick: () => void }) {
  return (
    <button 
      onClick={onClick}
      className={`flex flex-col items-center justify-center transition-colors ${active ? 'text-primary-lime' : 'text-zinc-500 hover:text-white'}`}
    >
      {icon}
      <span className="font-lexend font-bold text-[10px] tracking-tighter mt-1 uppercase">{label}</span>
      {active && <motion.div layoutId="nav-dot" className="w-1 h-1 bg-primary-lime rounded-full mt-0.5" />}
    </button>
  );
}

function HomeSection({ onShop }: { onShop: () => void }) {
  return (
    <div className="space-y-0">
      <section className="relative h-[80vh] w-full overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop" 
          alt="Atleta" 
          className="absolute inset-0 w-full h-full object-cover grayscale brightness-50"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
        <div className="absolute bottom-12 left-0 w-full px-6 space-y-6">
          <div className="space-y-2">
            <span className="bg-primary-lime text-black px-3 py-1 font-lexend font-bold text-xs uppercase tracking-widest">NUEVA TEMPORADA</span>
            <h2 className="text-display-xl font-lexend font-black text-white italic uppercase leading-[0.9]">DESATA TU POTENCIAL</h2>
            <p className="text-zinc-400 font-sans text-lg max-w-sm">Equipamiento técnico para los implacables. Rendimiento al ritmo de tu ambición.</p>
          </div>
          <button 
            onClick={onShop}
            className="w-full bg-primary-lime text-black font-lexend font-black py-5 text-lg uppercase tracking-wider hover:scale-[1.02] active:scale-95 transition-all"
          >
            COMPRAR COLECCIÓN
          </button>
        </div>
      </section>

      <section className="p-6 space-y-8">
        <div className="flex justify-between items-end">
          <h3 className="text-headline-lg font-lexend italic uppercase">CATEGORÍAS</h3>
          <span className="text-primary-lime font-lexend font-bold text-sm uppercase tracking-widest">VER TODO</span>
        </div>
        <div className="grid grid-cols-3 gap-3">
          {['CALZADO', 'APPAREL', 'RELOJES'].map((cat, i) => (
             <div key={cat} className="relative aspect-[3/4] bg-surface-charcoal overflow-hidden group">
                <img 
                  src={[
                    "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=2070&auto=format&fit=crop",
                    "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2070&auto=format&fit=crop",
                    "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=2070&auto=format&fit=crop"
                  ][i]}
                  className="w-full h-full object-cover opacity-60 group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 flex items-end p-3">
                  <span className="font-lexend font-bold uppercase text-[10px] tracking-widest">{cat}</span>
                </div>
             </div>
          ))}
        </div>
      </section>

      <section className="bg-primary-lime p-8 text-black space-y-6 mt-12 mx-6">
        <h3 className="text-headline-lg font-lexend font-black uppercase italic leading-none text-center">LECTURAS DE VELOCIDAD</h3>
        <p className="text-center font-medium">Recibe las últimas metodologías de entrenamiento en tu correo.</p>
        <div className="flex flex-col gap-3">
          <input 
            type="email" 
            placeholder="TU EMAIL" 
            className="bg-transparent border-b-2 border-black p-3 font-lexend font-bold focus:outline-none placeholder:text-black/40"
          />
          <button className="bg-black text-primary-lime font-lexend font-black py-4 uppercase">SUSCRIBIRSE</button>
        </div>
      </section>
    </div>
  );
}

function ShopSection({ onSelectProduct }: { onSelectProduct: (p: Product) => void }) {
  const [filter, setFilter] = useState('TODO');

  const filteredProducts = useMemo(() => {
    if (filter === 'TODO') return PRODUCTS;
    return PRODUCTS.filter(p => p.category.toUpperCase().includes(filter) || (filter === 'COMPRESIÓN' && p.category === 'PRO SERIES'));
  }, [filter]);

  return (
    <div className="p-6 space-y-8">
      <div className="space-y-2">
        <h2 className="text-display-xl font-lexend font-black italic uppercase">EQUIPO ÉLITE</h2>
        <p className="text-zinc-500 text-lg">Hardware técnico para el atleta moderno.</p>
      </div>

      <div className="flex gap-2 overflow-x-auto hide-scrollbar">
        {['TODO', 'COMPRESIÓN', 'CALZADO', 'APPAREL'].map((f) => (
          <button 
            key={f} 
            onClick={() => setFilter(f)}
            className={`px-5 py-2 rounded-full font-lexend text-xs font-bold uppercase whitespace-nowrap transition-colors ${filter === f ? 'bg-primary-lime text-black' : 'bg-surface-charcoal text-white hover:bg-surface-border'}`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-4 gap-y-10">
        {filteredProducts.map(product => (
          <div key={product.id} className="space-y-3 cursor-pointer group" onClick={() => onSelectProduct(product)}>
            <div className="relative aspect-[3/4] bg-surface-charcoal overflow-hidden ">
              <img src={product.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              {product.isNew && <span className="absolute top-3 left-3 bg-primary-lime text-black px-2 py-0.5 text-[9px] font-lexend font-black uppercase tracking-widest">NUEVO</span>}
            </div>
            <div>
              <h4 className="font-lexend font-bold text-sm uppercase">{product.name}</h4>
              <div className="flex justify-between items-center mt-1">
                <span className="text-zinc-400 text-xs">${product.price.toFixed(2)}</span>
                {product.isLimited && <Zap size={14} className="text-primary-lime" />}
              </div>
            </div>
          </div>
        ))}
        {filteredProducts.length === 0 && (
          <div className="col-span-2 py-20 text-center text-zinc-500 font-lexend uppercase tracking-widest">
            No se encontraron productos
          </div>
        )}
      </div>
    </div>
  );
}

function ProductDetails({ product, onAddToCart }: { product: Product, onAddToCart: (size: string) => void }) {
  const [selectedSize, setSelectedSize] = useState('M');

  return (
    <div className="p-0 animate-in fade-in slide-in-from-right-10 duration-500">
      <div className="relative aspect-[4/5] w-full">
        <img src={product.image} className="h-full w-full object-cover" />
        <div className="absolute top-6 left-6 grid grid-cols-1 gap-2">
           <div className="w-12 h-12 bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20">
              <Star size={20} className="text-primary-lime" />
           </div>
        </div>
      </div>

      <div className="p-6 space-y-8">
        <div className="space-y-2">
           <span className="text-primary-lime font-lexend font-bold text-[10px] tracking-[0.3em] uppercase">{product.category}</span>
           <h1 className="text-headline-lg font-lexend font-black italic uppercase leading-none">{product.name}</h1>
           <div className="flex items-baseline gap-4 mt-2">
             <span className="text-2xl font-lexend font-bold text-white">${product.price.toFixed(2)}</span>
             {product.originalPrice && <span className="text-zinc-500 line-through text-sm">${product.originalPrice.toFixed(2)}</span>}
           </div>
        </div>

        {product.specs && (
          <div className="grid grid-cols-2 gap-4 border-y border-surface-border py-6">
            <TechStat label="TRANSPIRABILIDAD" value={product.specs.breathability} />
            <TechStat label="COMPRESIÓN" value={product.specs.compression} />
          </div>
        )}

        <div className="space-y-4">
          <div className="flex justify-between items-center text-zinc-500 uppercase font-lexend font-bold text-[10px] tracking-widest">
            <span>SELECCIONAR TALLA</span>
            <span className="text-primary-lime underline cursor-pointer">GUÍA</span>
          </div>
          <div className="grid grid-cols-4 gap-2">
            {['S', 'M', 'L', 'XL'].map(size => (
              <button 
                key={size}
                onClick={() => setSelectedSize(size)}
                className={`h-12 font-lexend font-bold border ${selectedSize === size ? 'bg-primary-lime text-black border-primary-lime' : 'border-surface-border text-white'}`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-zinc-500 font-lexend font-bold text-[10px] tracking-widest uppercase">ESPECIFICACIONES DE RENDIMIENTO</label>
          <p className="text-zinc-400 leading-relaxed font-sans">{product.description}</p>
        </div>

        <button 
          onClick={() => onAddToCart(selectedSize)}
          className="w-full bg-primary-lime text-black py-6 font-lexend font-black uppercase text-lg italic tracking-[0.1em] flex items-center justify-center gap-4 active:scale-95 transition-transform"
        >
          <ShoppingCart size={22} />
          AÑADIR AL CARRITO
        </button>
        <p className="text-center text-[9px] text-zinc-600 font-lexend font-bold tracking-widest uppercase">ENVÍO RÁPIDO GRATUITO PARA SOCIOS ÉLITE</p>
      </div>
    </div>
  );
}

function TechStat({ label, value }: { label: string, value: number }) {
  return (
    <div className="space-y-2">
      <span className="text-primary-lime font-lexend font-bold text-[9px] uppercase tracking-widest">{label}</span>
      <div className="h-1 bg-surface-charcoal w-full">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="h-full bg-primary-lime" 
        />
      </div>
    </div>
  );
}

function CartSection({ cart, onRemove, onUpdateQty, subtotal, onCheckout }: any) {
  if (cart.length === 0) return (
    <div className="flex flex-col items-center justify-center h-[60vh] space-y-6">
      <ShoppingBag size={80} className="text-zinc-800" />
      <h2 className="text-headline-lg font-lexend font-black uppercase italic text-zinc-500">CARRITO VACÍO</h2>
      <button className="text-primary-lime font-lexend font-bold underline uppercase">SEGUIR COMPRANDO</button>
    </div>
  );

  return (
    <div className="p-6 space-y-12">
      <div className="space-y-2">
        <h1 className="text-display-xl font-lexend font-black italic uppercase leading-none">TU CARRITO</h1>
        <p className="text-zinc-500 uppercase font-lexend font-bold text-xs">CUIDANDO TU RENDIMIENTO</p>
      </div>

      <div className="space-y-8">
        {cart.map((item: any) => (
          <div key={`${item.id}-${item.selectedSize}`} className="flex gap-4 group">
            <div className="w-24 h-32 bg-surface-charcoal flex-shrink-0">
              <img src={item.image} className="w-full h-full object-cover opacity-80" />
            </div>
            <div className="flex-grow flex flex-col justify-between py-1">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-lexend font-bold text-sm uppercase">{item.name}</h3>
                  <p className="text-zinc-600 font-lexend font-bold text-[10px] tracking-widest uppercase mt-1">CARBON / {item.selectedSize}</p>
                </div>
                <button onClick={() => onRemove(item.id, item.selectedSize)}><X size={18} className="text-zinc-600 hover:text-white" /></button>
              </div>
              <div className="flex justify-between items-center">
                <div className="flex items-center border border-surface-border">
                  <button onClick={() => onUpdateQty(item.id, item.selectedSize, -1)} className="p-2 text-zinc-400 hover:text-white"><Minus size={14} /></button>
                  <span className="px-3 font-lexend font-bold text-xs">{item.quantity}</span>
                  <button onClick={() => onUpdateQty(item.id, item.selectedSize, 1)} className="p-2 text-zinc-400 hover:text-white"><Plus size={14} /></button>
                </div>
                <span className="font-lexend font-bold text-primary-lime">${(item.price * item.quantity).toFixed(2)}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="space-y-6">
        <h2 className="text-headline-lg font-lexend font-black uppercase italic">RESUMEN</h2>
        <div className="bg-surface-charcoal p-6 space-y-4">
           <div className="flex justify-between text-sm">
             <span className="text-zinc-500">SUBTOTAL</span>
             <span>${subtotal.toFixed(2)}</span>
           </div>
           <div className="flex justify-between text-sm">
             <span className="text-zinc-500">ENVÍO</span>
             <span className="text-primary-lime font-bold">EXPRESS GRATIS</span>
           </div>
           <div className="h-px bg-surface-border my-2" />
           <div className="flex justify-between items-baseline">
             <span className="font-lexend font-bold italic tracking-widest text-lg">TOTAL</span>
             <span className="font-lexend font-black text-2xl text-primary-lime">${subtotal.toFixed(2)}</span>
           </div>
        </div>
      </div>

      <button 
        onClick={onCheckout}
        className="w-full bg-primary-lime text-black py-6 font-lexend font-black uppercase italic text-lg tracking-widest hover:bg-white transition-colors"
      >
        PAGAR AHORA
      </button>
    </div>
  );
}

function CheckoutSection({ subtotal, onBack, onHome }: { subtotal: number, onBack: () => void, onHome: () => void }) {
  const [isSuccess, setIsSuccess] = useState(false);

  if (isSuccess) {
    return (
      <div className="p-6 h-[80vh] flex flex-col items-center justify-center space-y-8 text-center">
        <div className="w-24 h-24 bg-primary-lime rounded-full flex items-center justify-center">
          <CheckCircle2 size={48} className="text-black" />
        </div>
        <div className="space-y-2">
          <h2 className="text-headline-lg font-lexend font-black italic uppercase">PEDIDO CONFIRMADO</h2>
          <p className="text-zinc-500">Tu equipamiento de alto rendimiento está en camino.</p>
        </div>
        <div className="bg-surface-charcoal p-6 w-full max-w-sm space-y-4">
           <div className="flex justify-between text-xs font-lexend font-bold uppercase tracking-widest">
              <span className="text-zinc-600">ID PEDIDO</span>
              <span>#VEL-9842</span>
           </div>
           <div className="flex justify-between text-xs font-lexend font-bold uppercase tracking-widest">
              <span className="text-zinc-600">ENTREGA ESTIMADA</span>
              <span>48 HORAS</span>
           </div>
        </div>
        <button 
          onClick={onHome}
          className="w-full max-w-sm bg-primary-lime text-black py-6 font-lexend font-black uppercase italic tracking-widest"
        >
          VOLVER AL INICIO
        </button>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-12">
      <div className="flex justify-between items-center">
        <button onClick={onBack} className="text-primary-lime"><X size={24} /></button>
        <div className="flex items-center gap-2 text-zinc-500">
           <span className="text-[10px] font-lexend font-bold tracking-widest uppercase">PAGO SEGURO</span>
           <Lock size={14} className="text-primary-lime" />
        </div>
      </div>

      <div className="space-y-12">
        <div className="space-y-6">
          <div className="flex items-center gap-3">
            <span className="text-2xl font-lexend font-black italic text-primary-lime">01</span>
            <h2 className="text-headline-md font-lexend font-black italic uppercase">ENVÍO</h2>
          </div>
          <div className="grid grid-cols-2 gap-4">
             <Input label="NOMBRE COMPLETO" placeholder="ALEX RIDER" colSpan="col-span-2" />
             <Input label="EMAIL" placeholder="ALEX@VELOCITY.COM" colSpan="col-span-2" />
             <Input label="DIRECCIÓN" placeholder="123 PERFORMANCE WAY" colSpan="col-span-2" />
             <Input label="CIUDAD" placeholder="METROPOLIS" />
             <Input label="CÓDIGO POSTAL" placeholder="90210" />
          </div>
        </div>

        <div className="space-y-6">
          <div className="flex items-center gap-3">
            <span className="text-2xl font-lexend font-black italic text-primary-lime">02</span>
            <h2 className="text-headline-md font-lexend font-black italic uppercase">MÉTODO DE PAGO</h2>
          </div>
          <div className="grid grid-cols-3 gap-2">
            <button className="border-2 border-primary-lime p-6 flex flex-col items-center justify-center gap-2">
              <ShoppingCart size={20} className="text-primary-lime" />
              <span className="text-[8px] font-lexend font-bold uppercase tracking-widest text-primary-lime">TARJETA</span>
            </button>
            <button className="border border-surface-border p-6 flex flex-col items-center justify-center gap-2 opacity-40 grayscale">
              <ShoppingCart size={20} />
              <span className="text-[8px] font-lexend font-bold uppercase tracking-widest">PAYPAL</span>
            </button>
            <button className="border border-surface-border p-6 flex flex-col items-center justify-center gap-2 opacity-40 grayscale">
              <Zap size={20} />
              <span className="text-[8px] font-lexend font-bold uppercase tracking-widest">CRIPTO</span>
            </button>
          </div>
          
          <div className="bg-surface-charcoal p-6 space-y-4">
             <Input label="NÚMERO DE TARJETA" placeholder="•••• •••• •••• 4421" colSpan="col-span-2" />
             <div className="grid grid-cols-2 gap-4">
               <Input label="VENCIMIENTO" placeholder="MM/YY" />
               <Input label="CVC" placeholder="•••" />
             </div>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        <div className="bg-surface-charcoal p-6 flex justify-between items-baseline">
           <span className="font-lexend font-bold italic tracking-widest">TOTAL FINAL</span>
           <span className="font-lexend font-black text-2xl text-primary-lime">${subtotal.toFixed(2)}</span>
        </div>
        <button 
          className="w-full bg-primary-lime text-black py-6 font-lexend font-black uppercase italic text-lg tracking-widest flex items-center justify-center gap-3 active:scale-95 transition-transform"
          onClick={() => setIsSuccess(true)}
        >
          CONFIRMAR PEDIDO
          <MoveRight size={20} />
        </button>
        <div className="flex justify-center gap-6 opacity-30">
          <ShieldCheck size={24} />
          <Truck size={24} />
          <CheckCircle2 size={24} />
        </div>
      </div>
    </div>
  );
}

function ProfileSection() {
  return (
    <div className="p-6 space-y-12">
      <div className="space-y-4 text-center">
        <div className="w-32 h-32 bg-primary-lime mx-auto rounded-full flex items-center justify-center border-4 border-surface-charcoal ring-2 ring-primary-lime">
           <User size={64} className="text-black" />
        </div>
        <div className="space-y-1">
          <h2 className="text-headline-lg font-lexend font-black italic uppercase leading-none">ALEX RIDER</h2>
          <p className="text-primary-lime font-lexend font-bold text-xs uppercase tracking-[0.2em]">SOCIO ÉLITE</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-surface-charcoal p-6 text-center space-y-2 border-l-2 border-primary-lime">
          <span className="text-headline-md font-lexend font-black text-white">2.4k</span>
          <p className="text-[10px] text-zinc-500 font-lexend font-bold tracking-widest uppercase">PUNTOS</p>
        </div>
        <div className="bg-surface-charcoal p-6 text-center space-y-2 border-l-2 border-primary-lime">
          <span className="text-headline-md font-lexend font-black text-white">12</span>
          <p className="text-[10px] text-zinc-500 font-lexend font-bold tracking-widest uppercase">PEDIDOS</p>
        </div>
      </div>

      <div className="space-y-6">
        <h3 className="text-headline-md font-lexend font-black italic uppercase">ÚLTIMOS LANZAMIENTOS</h3>
        <div className="space-y-2">
          {['LOGROS', 'DIRECCIONES', 'PAGOS', 'MEMBRESÍA'].map(item => (
            <div key={item} className="flex justify-between items-center bg-surface-charcoal p-4 hover:bg-surface-border transition-colors cursor-pointer group">
              <span className="font-lexend font-bold text-sm tracking-widest uppercase">{item}</span>
              <MoveRight size={18} className="text-primary-lime transform group-hover:translate-x-1 transition-transform" />
            </div>
          ))}
        </div>
      </div>

      <button className="w-full border border-zinc-800 text-zinc-500 font-lexend font-bold py-4 uppercase tracking-[0.2em] hover:text-white hover:border-white transition-colors">
        CERRAR SESIÓN
      </button>
    </div>
  );
}

function Input({ label, placeholder, colSpan = "col-span-1" }: { label: string, placeholder: string, colSpan?: string }) {
  return (
    <div className={colSpan}>
      <label className="text-zinc-600 font-lexend font-bold text-[9px] uppercase tracking-widest mb-1 block">{label}</label>
      <input 
        type="text" 
        placeholder={placeholder}
        className="w-full bg-transparent border-b border-surface-border p-2 font-lexend font-bold focus:outline-none focus:border-primary-lime transition-colors placeholder:text-zinc-800"
      />
    </div>
  );
}
