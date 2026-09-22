'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { ArrowRight, Check, ChevronDown, Heart, Menu, Minus, Plus, Search, ShoppingBag, X } from 'lucide-react'

type Product = { id: number; name: string; category: string; price: number; image: string; tag?: string }

const products: Product[] = [
  { id: 1, name: 'Solene Arc Lamp', category: 'Lighting', price: 18500, image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=85', tag: 'Featured' },
  { id: 2, name: 'Mira Travertine Tray', category: 'Objects', price: 7200, image: 'https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=900&q=85' },
  { id: 3, name: 'Arden Framed Print', category: 'Wall Art', price: 12800, image: 'https://images.unsplash.com/photo-1577083552431-6e5fd01aa342?auto=format&fit=crop&w=900&q=85', tag: 'New' },
  { id: 4, name: 'Cora Oak Mirror', category: 'Mirrors', price: 24000, image: 'https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=900&q=85' },
  { id: 5, name: 'Noma Sculptural Vase', category: 'Objects', price: 6800, image: 'https://images.unsplash.com/photo-1581783898377-1c85bf937427?auto=format&fit=crop&w=900&q=85' },
  { id: 6, name: 'Linea Wall Sconce', category: 'Lighting', price: 15400, image: 'https://images.unsplash.com/photo-1540932239986-30128078f3c5?auto=format&fit=crop&w=900&q=85' },
  { id: 7, name: 'Sculptural Ceramic Vase', category: 'Objects', price: 7400, image: 'https://images.unsplash.com/photo-1784651859104-0b7c6c935693?auto=format&fit=max&w=1200&q=85', tag: 'Demo' },
  { id: 8, name: 'Decorative Dried-Flower Vase', category: 'Objects', price: 6200, image: 'https://images.unsplash.com/photo-1784651859104-0b7c6c935693?auto=format&fit=max&w=1200&q=85', tag: 'Demo' },
  { id: 9, name: 'Minimal White Display Vase', category: 'Objects', price: 5600, image: 'https://images.unsplash.com/photo-1784653547822-339fd4ae08a1?auto=format&fit=max&w=1200&q=85', tag: 'Demo' },
  { id: 10, name: 'Decorative Glass Candle Holder', category: 'Objects', price: 3200, image: 'https://images.unsplash.com/photo-1616431629879-af0e95bf9f88?auto=format&fit=max&w=1200&q=85', tag: 'Demo' },
  { id: 11, name: 'Carved Wooden Sculpture', category: 'Objects', price: 11800, image: 'https://images.unsplash.com/photo-1778983566490-bb66d0f21da4?auto=format&fit=max&w=1200&q=85', tag: 'Demo' },
  { id: 12, name: 'Decorative Spiral Mirror', category: 'Mirrors', price: 21500, image: 'https://images.unsplash.com/photo-1785689552474-f4a396463499?auto=format&fit=max&w=1200&q=85', tag: 'Demo' },
  { id: 13, name: 'Oval Ambient Wall Mirror', category: 'Mirrors', price: 17800, image: 'https://images.unsplash.com/photo-1784601680693-dcee08d57fbe?auto=format&fit=max&w=1200&q=85', tag: 'Demo' },
  { id: 14, name: 'Warm Wooden Table Lamp', category: 'Lighting', price: 12900, image: 'https://images.unsplash.com/photo-1779910711155-aeebc1fe3284?auto=format&fit=max&w=1200&q=85', tag: 'Demo' },
  { id: 15, name: 'Contemporary Mushroom Table Lamp', category: 'Lighting', price: 8900, image: 'https://images.unsplash.com/photo-1786325835316-6af65bd31231?auto=format&fit=max&w=1200&q=85', tag: 'Demo' },
  { id: 16, name: 'Twin Ambient Table Lamps', category: 'Lighting', price: 14500, image: 'https://images.unsplash.com/photo-1779910711155-aeebc1fe3284?auto=format&fit=max&w=1200&q=85', tag: 'Demo' },
  { id: 17, name: 'Geometric Framed Wall Art', category: 'Wall Art', price: 9800, image: 'https://images.unsplash.com/photo-1781888677808-4740a5172a56?auto=format&fit=max&w=1200&q=85', tag: 'Demo' },
  { id: 18, name: 'Abstract Framed Artwork', category: 'Wall Art', price: 13400, image: 'https://images.unsplash.com/photo-1784653548946-e7444b1d12d7?auto=format&fit=max&w=1200&q=85', tag: 'Demo' },
  { id: 19, name: 'Natural Wood Decorative Tray', category: 'Objects', price: 4300, image: 'https://images.unsplash.com/photo-1730112636370-991b05c45d4b?auto=format&fit=max&w=1200&q=85', tag: 'Demo' },
  { id: 20, name: 'Editorial Console Display', category: 'Objects', price: 11200, image: 'https://images.unsplash.com/photo-1784651859174-d7e6f802d54e?auto=format&fit=max&w=1200&q=85', tag: 'Demo' },
  { id: 21, name: 'Modern Decorative Object', category: 'Objects', price: 5100, image: 'https://images.unsplash.com/photo-1773516035232-d877572670bb?auto=format&fit=max&w=1200&q=85', tag: 'Demo' },
  { id: 22, name: 'Wooden Interior Display Piece', category: 'Objects', price: 8700, image: 'https://images.unsplash.com/photo-1783018563065-2e6a1f9c6f68?auto=format&fit=max&w=1200&q=85', tag: 'Demo' },
  { id: 23, name: 'Elegant Vase & Table Display', category: 'Objects', price: 9600, image: 'https://images.unsplash.com/photo-1784653547334-cde9fdbbed08?auto=format&fit=max&w=1200&q=85', tag: 'Demo' },
  { id: 24, name: 'Warm Wood & Mirror Interior Accent', category: 'Objects', price: 10600, image: 'https://images.unsplash.com/photo-1771775529036-2a9dc65ca54b?auto=format&fit=max&w=1200&q=85', tag: 'Demo' },
]

const categories = [
  ['Wooden Decor', 'Warm forms, honest materials', 'https://images.unsplash.com/photo-1604014237800-1c9102c219da?auto=format&fit=crop&w=800&q=85'],
  ['Lighting', 'Light that changes a room', 'https://images.unsplash.com/photo-1540932239986-30128078f3c5?auto=format&fit=crop&w=800&q=85'],
  ['Wall Art', 'Quiet pieces with presence', 'https://images.unsplash.com/photo-1577083552431-6e5fd01aa342?auto=format&fit=crop&w=800&q=85'],
]

const money = (value: number) => `Rs. ${value.toLocaleString('en-PK')}`

export default function Page() {
  const [cart, setCart] = useState<Product[]>([])
  const [wishlist, setWishlist] = useState<number[]>([])
  const [query, setQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState('All pieces')
  const [cartOpen, setCartOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [notice, setNotice] = useState('')

  const filtered = useMemo(() => products.filter((product) => {
    const matchesCategory = activeCategory === 'All pieces' || product.category === activeCategory
    const haystack = `${product.name} ${product.category}`.toLowerCase()
    return matchesCategory && haystack.includes(query.toLowerCase())
  }), [activeCategory, query])

  const addToCart = (product: Product) => {
    setCart((items) => [...items, product])
    setCartOpen(true)
    setNotice(`${product.name} added to your collection`)
    window.setTimeout(() => setNotice(''), 2400)
  }

  const toggleWish = (id: number) => setWishlist((items) => items.includes(id) ? items.filter((item) => item !== id) : [...items, id])
  const total = cart.reduce((sum, item) => sum + item.price, 0)

  return (
    <main className="site-shell">
      <div className="announcement">Complimentary delivery on orders over Rs. 25,000 <span>↗</span></div>
      <header className="header">
        <button className="mobile-menu" aria-label="Open menu" onClick={() => setMenuOpen(!menuOpen)}><Menu size={21} /></button>
        <Link href="#top" className="wordmark">FORM &amp; FIBRE<span>.</span></Link>
        <nav className={menuOpen ? 'nav nav-open' : 'nav'}>
          <Link href="#shop">Shop</Link><Link href="#categories">Collections</Link><Link href="#story">Our story</Link><Link href="#journal">Journal</Link>
        </nav>
        <div className="header-actions">
          <label className="search-box"><Search size={16} /><input aria-label="Search pieces" placeholder="Search" value={query} onChange={(e) => setQuery(e.target.value)} /></label>
          <button className="icon-button" aria-label="Wishlist"><Heart size={18} strokeWidth={1.5} /><sup>{wishlist.length || ''}</sup></button>
          <button className="bag-button" aria-label="Open bag" onClick={() => setCartOpen(true)}><ShoppingBag size={18} strokeWidth={1.5} /><span>Bag ({cart.length})</span></button>
        </div>
      </header>

      <section id="top" className="hero">
        <div className="hero-copy"><p className="eyebrow">Objects for considered spaces</p><h1>Bring intention<br /><em>home.</em></h1><p className="hero-text">A quiet collection of functional objects, sculptural forms and warm light — made to live with.</p><Link href="#shop" className="button button-dark">Explore the collection <ArrowRight size={16} /></Link></div>
        <div className="hero-image"><img src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1500&q=90" alt="Warmly lit interior with considered home objects" /><div className="hero-caption">No. 01 / The warm edit</div></div>
      </section>

      <section id="categories" className="section category-section"><div className="section-intro"><p className="eyebrow">Browse by feeling</p><h2>Made for the<br /><em>everyday ritual.</em></h2></div><div className="category-grid">{categories.map(([name, desc, image]) => <Link href="#shop" key={name} className="category-card"><div className="category-image"><img src={image} alt={name} /></div><div className="category-meta"><div><h3>{name}</h3><p>{desc}</p></div><ArrowRight size={18} /></div></Link>)}</div></section>

      <section id="shop" className="section shop-section"><div className="shop-heading"><div><p className="eyebrow">The collection</p><h2>Objects with <em>presence.</em></h2></div><p className="shop-description">Thoughtfully selected pieces that add texture, light and a little more meaning to the spaces you inhabit.</p></div><div className="filter-row"><div className="filters">{['All pieces', 'Lighting', 'Objects', 'Wall Art', 'Mirrors'].map((category) => <button key={category} className={activeCategory === category ? 'filter active' : 'filter'} onClick={() => setActiveCategory(category)}>{category}</button>)}</div><button className="sort-button">Sort: Featured <ChevronDown size={15} /></button></div><div className="product-grid">{filtered.map((product) => <article className="product-card" key={product.id}><div className="product-image"><img src={product.image} alt={product.name} /><div className="product-tag">{product.tag || product.category}</div><button className={wishlist.includes(product.id) ? 'wish active' : 'wish'} aria-label={`Add ${product.name} to wishlist`} onClick={() => toggleWish(product.id)}><Heart size={17} fill={wishlist.includes(product.id) ? 'currentColor' : 'none'} /></button><button className="quick-add" onClick={() => addToCart(product)}>Add to bag <Plus size={15} /></button></div><div className="product-info"><div><h3>{product.name}</h3><p>{product.category}</p></div><strong>{money(product.price)}</strong></div></article>)}</div>{filtered.length === 0 && <div className="empty-results">No pieces found. Try another search or category.</div>}</section>

      <section id="story" className="story section"><div className="story-image"><img src="https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=85" alt="Natural materials in a quiet interior" /></div><div className="story-copy"><p className="eyebrow">The Form &amp; Fibre philosophy</p><h2>Less, but<br /><em>better.</em></h2><p>We believe the things we live with should earn their place. Our collection is a study in proportion, texture and the small details that make a house feel like yours.</p><Link href="#shop" className="text-link">Discover our approach <ArrowRight size={16} /></Link></div></section>

      <section id="journal" className="newsletter"><p className="eyebrow">From the journal</p><h2>Notes on living<br /><em>beautifully.</em></h2><p>Occasional notes on materials, makers and making space for what matters.</p><div className="email-row"><input placeholder="Your email address" type="email" aria-label="Email address" /><button className="button button-dark">Subscribe <ArrowRight size={16} /></button></div></section>
      <footer className="footer"><div><Link href="#top" className="wordmark">FORM &amp; FIBRE<span>.</span></Link><p>Objects for considered spaces.</p></div><div className="footer-links"><div><p className="eyebrow">Explore</p><Link href="#shop">Shop all</Link><Link href="#categories">Collections</Link><Link href="#story">Our story</Link></div><div><p className="eyebrow">Contact</p><a href="mailto:[EMAIL]">[EMAIL]</a><a href="https://instagram.com" target="_blank">Instagram ↗</a><a href="https://wa.me/0000000000" target="_blank">WhatsApp ↗</a></div></div><div className="footer-bottom"><span>© 2026 Form &amp; Fibre</span><span>Made with intention.</span></div></footer>

      {notice && <div className="toast"><Check size={16} /> {notice}</div>}
      {cartOpen && <div className="drawer-backdrop" onClick={() => setCartOpen(false)}><aside className="cart-drawer" onClick={(e) => e.stopPropagation()}><div className="drawer-head"><div><p className="eyebrow">Your collection</p><h2>Shopping bag <span>({cart.length})</span></h2></div><button className="close-button" onClick={() => setCartOpen(false)} aria-label="Close bag"><X size={20} /></button></div>{cart.length === 0 ? <div className="empty-cart"><ShoppingBag size={28} strokeWidth={1} /><p>Your bag is empty.</p><span>Discover something beautiful for your space.</span><button className="button button-dark" onClick={() => setCartOpen(false)}>Continue shopping</button></div> : <><div className="cart-items">{cart.map((item, index) => <div className="cart-item" key={`${item.id}-${index}`}><img src={item.image} alt={item.name} /><div><h3>{item.name}</h3><p>{item.category}</p><strong>{money(item.price)}</strong></div><button aria-label="Remove item" onClick={() => setCart((items) => items.filter((_, i) => i !== index))}><X size={16} /></button></div>)}</div><div className="cart-summary"><div><span>Subtotal</span><strong>{money(total)}</strong></div><p>Delivery calculated at checkout.</p><Link href="#checkout" className="button button-dark full" onClick={() => setCartOpen(false)}>Proceed to checkout <ArrowRight size={16} /></Link></div></>}</aside></div>}
    </main>
  )
}
