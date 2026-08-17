import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Clock, ShieldCheck, BadgeCheck, MapPin, Gavel, Heart, Star, Filter, UserPlus, Truck, CreditCard, Trophy, Camera, ChevronRight, Menu, X } from 'lucide-react';
import { Card, CardContent } from './components/ui/card.jsx';
import { Button } from './components/ui/button.jsx';

const auctionLots = [
  { id: 101, name: 'Blue Baron', strain: 'Janssen x Van Loon', category: 'Sprint', sex: 'Cock', age: '2024 bred', location: 'Dublin, Ireland', seller: 'Dublin Premier Lofts', currentBid: 620, bids: 18, status: 'Live Auction', timeLeft: '2h 14m', ring: 'IE-24-DPL-1107', highlights: ['Winner bloodline', 'Verified ring', 'Sprint specialist'], image: 'https://loremflickr.com/900/650/pigeon,racing?lock=11' },
  { id: 102, name: 'Ruby Queen', strain: 'Heremans-Ceusters', category: 'Middle Distance', sex: 'Hen', age: '2023 bred', location: 'Cork, Ireland', seller: 'Munster Racing Stud', currentBid: 880, bids: 25, status: 'Ending Soon', timeLeft: '38m', ring: 'IE-23-MRS-0842', highlights: ['Top breeder hen', 'Strong pedigree', 'DNA verified'], image: 'https://loremflickr.com/900/650/pigeon,bird?lock=12' },
  { id: 103, name: 'North Star Ace', strain: 'Aarden x Koopman', category: 'Long Distance', sex: 'Cock', age: '2022 bred', location: 'Belfast, Northern Ireland', seller: 'North Star Lofts', currentBid: 1240, bids: 31, status: 'Reserve Met', timeLeft: '5h 02m', ring: 'GB-22-NSL-1901', highlights: ['Long distance family', 'Proven racer', 'Transport available'], image: 'https://loremflickr.com/900/650/racing-pigeon?lock=13' },
  { id: 104, name: 'Silver Arrow', strain: 'Leo Heremans', category: 'Sprint', sex: 'Hen', age: '2025 bred', location: 'Galway, Ireland', seller: 'Atlantic Wing Lofts', currentBid: 410, bids: 9, status: 'Live Auction', timeLeft: '1d 4h', ring: 'IE-25-AWL-3309', highlights: ['Young bird', 'Fast family', 'Ideal stock prospect'], image: 'https://loremflickr.com/900/650/homing-pigeon?lock=14' },
  { id: 105, name: 'Golden Flight', strain: 'Koopman x Vandenabeele', category: 'All Rounder', sex: 'Cock', age: '2023 bred', location: 'Wexford, Ireland', seller: 'South Coast Flyers', currentBid: 760, bids: 16, status: 'Live Auction', timeLeft: '9h 45m', ring: 'IE-23-SCF-0218', highlights: ['All-round genetics', 'Excellent handling', 'Pedigree included'], image: 'https://loremflickr.com/900/650/pigeon,loft?lock=15' },
  { id: 106, name: 'Champion Pearl', strain: 'Gaby Vandenabeele', category: 'Breeding Stock', sex: 'Hen', age: '2021 bred', location: 'Kildare, Ireland', seller: 'Royal County Lofts', currentBid: 1520, bids: 42, status: 'Sold', timeLeft: 'Closed', ring: 'IE-21-RCL-7710', highlights: ['Premium stock hen', 'Auction closed', 'Buyer verified'], image: 'https://loremflickr.com/900/650/pigeon,portrait?lock=16' },
];

const categories = ['All', 'Sprint', 'Middle Distance', 'Long Distance', 'All Rounder', 'Breeding Stock'];

const statusStyles = {
  'Live Auction': 'bg-emerald-100 text-emerald-700 border-emerald-200',
  'Ending Soon': 'bg-amber-100 text-amber-800 border-amber-200',
  'Reserve Met': 'bg-blue-100 text-blue-700 border-blue-200',
  Sold: 'bg-slate-200 text-slate-700 border-slate-300',
};

function formatCurrency(value) {
  return new Intl.NumberFormat('en-IE', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(value);
}

function StatusBadge({ status }) {
  return <span className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold ${statusStyles[status] || 'bg-slate-100 text-slate-700 border-slate-200'}`}>{status}</span>;
}

function LotCard({ lot }) {
  return (
    <motion.article layout initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }} className="group overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-slate-200 transition-all hover:-translate-y-1 hover:shadow-xl">
      <div className="relative h-64 overflow-hidden bg-slate-200">
        <img src={lot.image} alt={`${lot.name} racing pigeon`} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
        <div className="absolute left-4 top-4 flex gap-2"><StatusBadge status={lot.status} /></div>
        <button className="absolute right-4 top-4 rounded-full bg-white/90 p-2 text-slate-700 shadow hover:bg-white" aria-label={`Add ${lot.name} to favourites`}><Heart className="h-5 w-5" /></button>
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-slate-950/80 to-transparent p-4 text-white">
          <p className="text-sm text-slate-200">{lot.ring}</p>
          <h3 className="text-2xl font-bold">{lot.name}</h3>
          <p className="text-sm text-slate-100">{lot.strain}</p>
        </div>
      </div>
      <div className="p-5">
        <div className="mb-4 grid grid-cols-2 gap-3 text-sm text-slate-600">
          <div className="rounded-2xl bg-slate-50 p-3"><p className="text-xs uppercase tracking-wide text-slate-400">Category</p><p className="font-semibold text-slate-800">{lot.category}</p></div>
          <div className="rounded-2xl bg-slate-50 p-3"><p className="text-xs uppercase tracking-wide text-slate-400">Sex / Age</p><p className="font-semibold text-slate-800">{lot.sex}, {lot.age}</p></div>
        </div>
        <div className="mb-4 flex items-center gap-2 text-sm text-slate-600"><MapPin className="h-4 w-4 text-slate-400" /><span>{lot.location}</span></div>
        <div className="mb-5 flex flex-wrap gap-2">{lot.highlights.map((item) => <span key={item} className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">{item}</span>)}</div>
        <div className="mb-5 rounded-3xl bg-slate-950 p-4 text-white">
          <div className="flex items-center justify-between"><div><p className="text-sm text-slate-300">Current bid</p><p className="text-3xl font-bold">{formatCurrency(lot.currentBid)}</p></div><div className="text-right"><p className="text-sm text-slate-300">Bids</p><p className="text-xl font-bold">{lot.bids}</p></div></div>
          <div className="mt-3 flex items-center gap-2 text-sm text-slate-200"><Clock className="h-4 w-4 text-amber-300" /><span>{lot.timeLeft}</span></div>
        </div>
        <div className="flex gap-3"><Button className="flex-1 rounded-2xl bg-blue-700 py-6 text-white hover:bg-blue-800" disabled={lot.status === 'Sold'}><Gavel className="mr-2 h-4 w-4" />{lot.status === 'Sold' ? 'Auction Closed' : 'Place Bid'}</Button><Button variant="outline" className="rounded-2xl py-6">Details</Button></div>
      </div>
    </motion.article>
  );
}

export default function App() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [mobileOpen, setMobileOpen] = useState(false);

  const filteredLots = useMemo(() => auctionLots.filter((lot) => {
    const matchesCategory = category === 'All' || lot.category === category;
    const text = `${lot.name} ${lot.strain} ${lot.seller} ${lot.location} ${lot.status}`.toLowerCase();
    return matchesCategory && text.includes(query.toLowerCase());
  }), [query, category]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-950">
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
          <a href="#home" className="flex items-center gap-3">
            <div className="grid h-11 w-11 place-items-center rounded-2xl bg-blue-700 text-white shadow-lg shadow-blue-700/20"><Gavel className="h-6 w-6" /></div>
            <div><p className="text-xl font-black tracking-tight">PigeonBid</p><p className="text-xs font-medium text-slate-500">Premium pigeon marketplace</p></div>
          </a>
          <nav className="hidden items-center gap-8 text-sm font-semibold text-slate-700 md:flex"><a href="#auctions" className="hover:text-blue-700">Auctions</a><a href="#gallery" className="hover:text-blue-700">Gallery</a><a href="#sellers" className="hover:text-blue-700">Sellers</a><a href="#process" className="hover:text-blue-700">How it works</a><a href="#contact" className="hover:text-blue-700">Contact</a></nav>
          <div className="hidden items-center gap-3 md:flex"><Button variant="outline" className="rounded-2xl">Sign in</Button><Button className="rounded-2xl bg-blue-700 text-white hover:bg-blue-800">List a pigeon</Button></div>
          <button onClick={() => setMobileOpen(!mobileOpen)} className="rounded-xl border border-slate-200 p-2 md:hidden" aria-label="Toggle navigation">{mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}</button>
        </div>
        {mobileOpen && <div className="border-t border-slate-200 bg-white px-5 py-4 md:hidden"><div className="grid gap-3 text-sm font-semibold"><a href="#auctions">Auctions</a><a href="#gallery">Gallery</a><a href="#sellers">Sellers</a><a href="#process">How it works</a><a href="#contact">Contact</a></div></div>}
      </header>

      <main id="home">
        <section className="relative overflow-hidden bg-slate-950 text-white">
          <div className="absolute inset-0 opacity-30"><img src="https://loremflickr.com/1600/900/pigeon,sky?lock=20" alt="Racing pigeon in flight" className="h-full w-full object-cover" /></div>
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/90 to-blue-950/70" />
          <div className="relative mx-auto grid max-w-7xl gap-12 px-5 py-24 lg:grid-cols-[1.1fr_0.9fr] lg:py-32">
            <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold text-blue-100 backdrop-blur"><ShieldCheck className="h-4 w-4" />Verified sellers, ring details and secure bidding</div>
              <h1 className="max-w-4xl text-5xl font-black tracking-tight sm:text-6xl lg:text-7xl">Professional racing pigeon auctions for serious fanciers.</h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-200">Discover champion bloodlines, verified race pigeons and trusted breeders across Ireland, the UK and Europe. Browse live auctions, review pedigree details and place secure bids from one marketplace.</p>
              <div className="mt-9 flex flex-col gap-4 sm:flex-row"><Button className="rounded-2xl bg-amber-400 px-8 py-7 text-base font-bold text-slate-950 hover:bg-amber-300">Browse live auctions<ChevronRight className="ml-2 h-5 w-5" /></Button><Button variant="outline" className="rounded-2xl border-white/30 bg-white/10 px-8 py-7 text-base font-bold text-white hover:bg-white/20">Sell your pigeons</Button></div>
              <div className="mt-10 grid max-w-2xl grid-cols-3 gap-4"><div className="rounded-3xl border border-white/10 bg-white/10 p-4 backdrop-blur"><p className="text-3xl font-black">120+</p><p className="text-sm text-slate-300">Active lots</p></div><div className="rounded-3xl border border-white/10 bg-white/10 p-4 backdrop-blur"><p className="text-3xl font-black">48</p><p className="text-sm text-slate-300">Verified lofts</p></div><div className="rounded-3xl border border-white/10 bg-white/10 p-4 backdrop-blur"><p className="text-3xl font-black">€1.5k</p><p className="text-sm text-slate-300">Top bid today</p></div></div>
            </motion.div>
            <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5, delay: 0.1 }} className="rounded-[2rem] border border-white/10 bg-white/10 p-4 shadow-2xl backdrop-blur-xl">
              <div className="overflow-hidden rounded-[1.5rem] bg-white text-slate-950"><img src="https://loremflickr.com/1000/720/racing-pigeon?lock=21" alt="Featured champion pigeon" className="h-80 w-full object-cover" /><div className="p-6"><div className="mb-4 flex items-center justify-between"><StatusBadge status="Ending Soon" /><span className="flex items-center gap-1 text-sm font-semibold text-amber-700"><Clock className="h-4 w-4" /> 38m left</span></div><h2 className="text-3xl font-black">Ruby Queen</h2><p className="mt-1 text-slate-600">Heremans-Ceusters breeding hen, Cork, Ireland</p><div className="mt-6 rounded-3xl bg-slate-100 p-5"><p className="text-sm text-slate-500">Current bid</p><div className="flex items-end justify-between"><p className="text-4xl font-black">€880</p><p className="text-sm font-semibold text-slate-500">25 bids</p></div></div></div></div>
            </motion.div>
          </div>
        </section>

        <section className="border-b border-slate-200 bg-white py-6"><div className="mx-auto grid max-w-7xl gap-4 px-5 md:grid-cols-4">{[[BadgeCheck, 'Verified listings', 'Ring, age and seller details'], [CreditCard, 'Secure bidding', 'Transparent bid history'], [Truck, 'Collection options', 'Arrange collection or transport'], [ShieldCheck, 'Welfare first', 'Responsible sale guidance']].map(([Icon, title, text]) => <div key={title} className="flex items-center gap-3 rounded-3xl bg-slate-50 p-4"><Icon className="h-8 w-8 text-blue-700" /><div><p className="font-bold">{title}</p><p className="text-sm text-slate-500">{text}</p></div></div>)}</div></section>

        <section id="auctions" className="mx-auto max-w-7xl px-5 py-16">
          <div className="mb-8 flex flex-col justify-between gap-5 lg:flex-row lg:items-end"><div><p className="mb-2 flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-blue-700"><Gavel className="h-4 w-4" /> Live marketplace</p><h2 className="text-4xl font-black tracking-tight">Featured auction lots</h2><p className="mt-3 max-w-2xl text-slate-600">Search approved lots, filter by racing type and review each pigeon’s name, status, current bid, ring number and seller details.</p></div><div className="grid gap-3 sm:grid-cols-[1fr_auto]"><div className="relative"><Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search pigeon, strain, seller, location" className="w-full rounded-2xl border border-slate-200 bg-white py-4 pl-12 pr-4 text-sm shadow-sm outline-none ring-blue-600 focus:ring-2 sm:w-96" /></div><Button variant="outline" className="rounded-2xl py-7"><Filter className="mr-2 h-4 w-4" />Filters</Button></div></div>
          <div className="mb-8 flex flex-wrap gap-3">{categories.map((item) => <button key={item} onClick={() => setCategory(item)} className={`rounded-full px-5 py-3 text-sm font-bold transition ${category === item ? 'bg-blue-700 text-white shadow-lg shadow-blue-700/20' : 'bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-slate-100'}`}>{item}</button>)}</div>
          <div className="grid gap-7 md:grid-cols-2 xl:grid-cols-3">{filteredLots.map((lot) => <LotCard key={lot.id} lot={lot} />)}</div>
        </section>

        <section id="gallery" className="bg-white py-16"><div className="mx-auto max-w-7xl px-5"><div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end"><div><p className="mb-2 flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-blue-700"><Camera className="h-4 w-4" /> Featured pigeon gallery</p><h2 className="text-4xl font-black tracking-tight">Champion pigeons on show</h2><p className="mt-3 max-w-2xl text-slate-600">Large gallery cards with captions for pigeon names, bloodline, auction status and current bid.</p></div><Button variant="outline" className="rounded-2xl">View full gallery</Button></div><div className="grid gap-5 lg:grid-cols-4">{auctionLots.slice(0, 4).map((lot, index) => <motion.figure key={lot.id} whileHover={{ y: -4 }} className={`${index === 0 ? 'lg:col-span-2 lg:row-span-2' : ''} group relative overflow-hidden rounded-[2rem] bg-slate-200 shadow-sm`}><img src={lot.image} alt={`${lot.name} pigeon gallery photo`} className={`${index === 0 ? 'h-[520px]' : 'h-64'} w-full object-cover transition duration-500 group-hover:scale-105`} /><figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950 via-slate-950/70 to-transparent p-5 text-white"><div className="mb-3"><StatusBadge status={lot.status} /></div><h3 className="text-2xl font-black">{lot.name}</h3><p className="text-sm text-slate-200">{lot.strain}</p><p className="mt-2 text-lg font-bold">{formatCurrency(lot.currentBid)} current bid</p></figcaption></motion.figure>)}</div></div></section>

        <section id="sellers" className="mx-auto max-w-7xl px-5 py-16"><div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center"><div><p className="mb-2 flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-blue-700"><Trophy className="h-4 w-4" /> Seller programme</p><h2 className="text-4xl font-black tracking-tight">Built for trusted lofts and serious buyers.</h2><p className="mt-4 text-slate-600">Sellers can present birds professionally with ring details, strain, age, location, pedigree highlights, image galleries, reserve prices and auction status. Buyers can search, shortlist and bid confidently.</p><div className="mt-7 flex gap-3"><Button className="rounded-2xl bg-blue-700 py-6 text-white hover:bg-blue-800"><UserPlus className="mr-2 h-4 w-4" />Apply as seller</Button><Button variant="outline" className="rounded-2xl py-6">Seller guide</Button></div></div><div className="grid gap-4 sm:grid-cols-2">{[['Verified loft profile', 'Show breeder details, location, seller rating and listing history.'], ['Pedigree information', 'Add strain, ring number, breeding notes and performance highlights.'], ['Auction controls', 'Set reserve, start bid, buy-now option and closing status.'], ['Buyer confidence', 'Use clear photos, accurate captions and responsible sale terms.']].map(([title, text]) => <Card key={title} className="rounded-3xl border-slate-200 shadow-sm"><CardContent className="p-6"><Star className="mb-4 h-7 w-7 text-amber-500" /><h3 className="text-lg font-black">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{text}</p></CardContent></Card>)}</div></div></section>

        <section id="process" className="bg-slate-950 py-16 text-white"><div className="mx-auto max-w-7xl px-5"><div className="mb-10 text-center"><p className="mb-2 text-sm font-bold uppercase tracking-wider text-amber-300">Simple, transparent process</p><h2 className="text-4xl font-black tracking-tight">How PigeonBid works</h2></div><div className="grid gap-5 md:grid-cols-4">{[['1', 'Create account', 'Register as a buyer or apply for verified seller access.'], ['2', 'Browse lots', 'Review photos, ring details, strain, auction status and current bid.'], ['3', 'Place secure bids', 'Bid live, track activity and shortlist favourite pigeons.'], ['4', 'Complete sale', 'Finalise payment terms and arrange welfare-focused collection.']].map(([step, title, text]) => <div key={step} className="rounded-3xl border border-white/10 bg-white/10 p-6 backdrop-blur"><div className="mb-5 grid h-12 w-12 place-items-center rounded-2xl bg-amber-400 text-xl font-black text-slate-950">{step}</div><h3 className="text-xl font-black">{title}</h3><p className="mt-3 text-sm leading-6 text-slate-300">{text}</p></div>)}</div></div></section>

        <section id="contact" className="bg-white py-16"><div className="mx-auto grid max-w-7xl gap-8 px-5 lg:grid-cols-[0.9fr_1.1fr]"><div><p className="mb-2 text-sm font-bold uppercase tracking-wider text-blue-700">Get in touch</p><h2 className="text-4xl font-black tracking-tight">Questions about buying, selling or listing a pigeon?</h2><p className="mt-4 text-slate-600">Use the contact form for auction support, seller applications, listing reviews, delivery or collection questions.</p><div className="mt-8 rounded-3xl bg-slate-100 p-6"><p className="font-bold">Marketplace note</p><p className="mt-2 text-sm leading-6 text-slate-600">All listings should include accurate bird details and responsible collection arrangements. Add your own terms, welfare policy and payment rules before launching publicly.</p></div></div><form className="rounded-[2rem] border border-slate-200 bg-slate-50 p-6 shadow-sm"><div className="grid gap-4 sm:grid-cols-2"><input className="rounded-2xl border border-slate-200 bg-white p-4 outline-none ring-blue-600 focus:ring-2" placeholder="Name" /><input className="rounded-2xl border border-slate-200 bg-white p-4 outline-none ring-blue-600 focus:ring-2" placeholder="Email" /></div><select className="mt-4 w-full rounded-2xl border border-slate-200 bg-white p-4 outline-none ring-blue-600 focus:ring-2"><option>Buyer enquiry</option><option>Seller application</option><option>Listing support</option><option>Transport or collection</option></select><textarea className="mt-4 min-h-36 w-full rounded-2xl border border-slate-200 bg-white p-4 outline-none ring-blue-600 focus:ring-2" placeholder="Tell us how we can help" /><Button className="mt-4 w-full rounded-2xl bg-blue-700 py-7 text-white hover:bg-blue-800">Send enquiry</Button></form></div></section>
      </main>

      <footer className="border-t border-slate-200 bg-slate-950 text-white"><div className="mx-auto grid max-w-7xl gap-8 px-5 py-10 md:grid-cols-4"><div className="md:col-span-2"><div className="mb-4 flex items-center gap-3"><div className="grid h-10 w-10 place-items-center rounded-2xl bg-blue-700"><Gavel className="h-5 w-5" /></div><p className="text-xl font-black">PigeonBid</p></div><p className="max-w-md text-sm leading-6 text-slate-400">A professional auction marketplace concept for racing pigeons, breeders and fanciers.</p></div><div><p className="mb-3 font-bold">Marketplace</p><div className="grid gap-2 text-sm text-slate-400"><a href="#auctions">Live auctions</a><a href="#gallery">Featured gallery</a><a href="#sellers">Seller programme</a></div></div><div><p className="mb-3 font-bold">Support</p><div className="grid gap-2 text-sm text-slate-400"><a href="#contact">Contact</a><a href="#process">How it works</a><a href="#home">Back to top</a></div></div></div></footer>
    </div>
  );
}
