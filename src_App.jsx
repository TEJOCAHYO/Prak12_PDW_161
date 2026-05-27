import React, { useState } from 'react';

// Data sementara (Array of Objects) untuk Katalog Produk
const DIECAST_DATA = [
  { id: 1, name: 'Nissan Skyline GT-R R34', category: 'JDM', price: 'Rp 350.000', image: 'https://images.unsplash.com/photo-1616422285623-13ff0162193c?w=500&auto=format&fit=crop&q=60', desc: 'Skala 1:64, ban karet, detail lampu depan-belakang sangat presisi.' },
  { id: 2, name: 'Porsche 911 GT3 RS', category: 'Euro', price: 'Rp 450.000', image: 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?w=500&auto=format&fit=crop&q=60', desc: 'Skala 1:64, warna ijo ikonik, kap mesin bisa dibuka.' },
  { id: 3, name: 'Dodge Charger 1970', category: 'Muscle', price: 'Rp 320.000', image: 'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=500&auto=format&fit=crop&q=60', desc: 'Edisi klasik Fast & Furious, bodi full diecast metal.' },
  { id: 4, name: 'Toyota Supra MK4', category: 'JDM', price: 'Rp 380.000', image: 'https://images.unsplash.com/photo-1611245319525-46f903820253?w=500&auto=format&fit=crop&q=60', desc: 'Skala 1:64, cat metalik livery balap legendaris.' },
  { id: 5, name: 'Ferrari SF90 Stradale', category: 'Euro', price: 'Rp 500.000', image: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=500&auto=format&fit=crop&q=60', desc: 'Supercar hybrid skala 1:64 dengan detail interior merah.' },
];

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedProduct, setSelectedProduct] = useState(null);

  // Filter produk berdasarkan kategori yang dipilih
  const filteredProducts = selectedCategory === 'All'
    ? DIECAST_DATA
    : DIECAST_DATA.filter(item => item.category === selectedCategory);

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 font-sans antialiased selection:bg-orange-500 selection:text-white">
      
      {/* NAVBAR */}
      <nav className="sticky top-0 z-40 bg-slate-900/80 backdrop-blur-md border-b border-slate-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="text-xl font-extrabold tracking-wider bg-gradient-to-r from-orange-500 to-amber-400 bg-clip-text text-transparent">
            HYPER_DRIVE
          </div>
          <div className="flex space-x-6 text-sm font-medium text-slate-300">
            <a href="#home" className="hover:text-orange-500 transition-colors">Home</a>
            <a href="#catalog" className="hover:text-orange-500 transition-colors">Catalog</a>
            <a href="#about" className="hover:text-orange-500 transition-colors">About</a>
          </div>
        </div>
      </nav>

      {/* HERO SECTION */}
      <header id="home" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16 text-center lg:text-left flex flex-col lg:flex-row items-center justify-between gap-12">
        <div className="space-y-6 max-w-xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-orange-500/10 text-orange-400 border border-orange-500/20">
            ⚡ Premium Diecast Collector
          </div>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight leading-tight">
            Explore the Art of <br />
            <span className="bg-gradient-to-r from-orange-500 to-amber-400 bg-clip-text text-transparent">Miniature Machines</span>
          </h1>
          <p className="text-slate-400 text-base sm:text-lg leading-relaxed">
            Selamat datang di portofolio galeri koleksi diecast skala 1:64. Kami menyajikan replika mobil performa tinggi dengan detail presisi tinggi dan kualitas terbaik.
          </p>
          <div className="pt-2">
            <a href="#catalog" className="inline-flex items-center justify-center px-6 py-3 font-semibold text-white bg-orange-600 hover:bg-orange-500 rounded-xl transition-all duration-200 shadow-lg shadow-orange-600/30 hover:-translate-y-0.5">
              Lihat Katalog Koleksi
            </a>
          </div>
        </div>
        <div className="relative group w-full max-w-md lg:max-w-none">
          <div className="absolute inset-0 bg-gradient-to-tr from-orange-500 to-amber-400 rounded-3xl blur-2xl opacity-20 group-hover:opacity-30 transition-opacity"></div>
          <img 
            src="https://images.unsplash.com/photo-1581235720704-06d3acfcb36f?w=600&auto=format&fit=crop&q=80" 
            alt="Hero Diecast" 
            className="relative rounded-3xl border border-slate-800 object-cover w-full h-[350px] shadow-2xl"
          />
        </div>
      </header>

      {/* CATALOG SECTION */}
      <section id="catalog" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-slate-800">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">Katalog Koleksi</h2>
            <p className="text-slate-400 text-sm mt-1">Gunakan filter untuk melihat kategori spesifik.</p>
          </div>
          
          {/* Category Filter Buttons */}
          <div className="flex flex-wrap gap-2 p-1 bg-slate-800/60 border border-slate-700/50 rounded-xl w-fit">
            {['All', 'JDM', 'Euro', 'Muscle'].map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 text-xs font-semibold rounded-lg transition-all duration-200 ${
                  selectedCategory === category
                    ? 'bg-orange-600 text-white shadow-md'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-700/50'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Product Grid (Responsive) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => (
            <div 
              key={product.id}
              className="group bg-slate-800/40 border border-slate-800 rounded-2xl overflow-hidden hover:border-slate-700 transition-all duration-300 hover:shadow-xl flex flex-col"
            >
              <div className="overflow-hidden bg-slate-950 aspect-[4/3] relative">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3 right-3 bg-slate-900/90 text-orange-400 border border-slate-700 text-[10px] uppercase font-bold tracking-wider px-2 py-1 rounded-md">
                  {product.category}
                </span>
              </div>
              <div className="p-5 flex flex-col flex-grow justify-between gap-4">
                <div>
                  <h3 className="font-bold text-lg text-slate-100 group-hover:text-orange-400 transition-colors line-clamp-1">
                    {product.name}
                  </h3>
                  <p className="text-slate-400 text-sm mt-1 font-semibold">{product.price}</p>
                </div>
                <button 
                  onClick={() => setSelectedProduct(product)}
                  className="w-full py-2.5 text-center text-xs font-semibold bg-slate-800 hover:bg-orange-600 text-slate-300 hover:text-white rounded-xl transition-all border border-slate-700 group-hover:border-transparent"
                >
                  Detail Selengkapnya
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ABOUT / STATS SECTION */}
      <section id="about" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-slate-800 text-center">
        <div className="max-w-2xl mx-auto space-y-4">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">Tentang Portofolio Ini</h2>
          <p className="text-slate-400 text-sm leading-relaxed">
            Website ini dibuat sebagai demonstrasi kemampuan pengembangan antarmuka (UI) menggunakan React modern dan utilitas styling Tailwind CSS. Fokus pada performa komponen, kerapihan layout grid, serta responsivitas di segala ukuran layar.
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 max-w-xl mx-auto mt-10">
          <div className="p-4 bg-slate-800/30 border border-slate-800/80 rounded-xl">
            <div className="text-2xl font-black text-orange-500">100%</div>
            <div className="text-xs text-slate-400 mt-1">Responsive Utility</div>
          </div>
          <div className="p-4 bg-slate-800/30 border border-slate-800/80 rounded-xl">
            <div className="text-2xl font-black text-orange-500">Vite</div>
            <div className="text-xs text-slate-400 mt-1">Build Tooling</div>
          </div>
          <div className="p-4 bg-slate-800/30 border border-slate-800/80 rounded-xl col-span-2 md:col-span-1">
            <div className="text-2xl font-black text-orange-500">React</div>
            <div className="text-xs text-slate-400 mt-1">State Managed</div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-slate-800 bg-slate-950/50 text-slate-500 text-xs py-8 text-center">
        <p>© 2026 Tugas Frontend React. Built with React, Vite, & Tailwind CSS.</p>
      </footer>

      {/* MODAL COMPONENT (Dinamis Berdasarkan State) */}
      {selectedProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
          <div className="bg-slate-800 border border-slate-700 w-full max-w-md rounded-2xl overflow-hidden shadow-2xl relative">
            <img src={selectedProduct.image} alt={selectedProduct.name} className="w-full h-48 object-cover" />
            <div className="p-6 space-y-4">
              <div>
                <span className="text-[10px] font-bold text-orange-400 bg-orange-500/10 border border-orange-500/20 px-2 py-0.5 rounded-md uppercase">
                  {selectedProduct.category}
                </span>
                <h3 className="text-xl font-bold text-slate-100 mt-2">{selectedProduct.name}</h3>
                <p className="text-orange-400 font-bold text-sm mt-1">{selectedProduct.price}</p>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed">
                {selectedProduct.desc}
              </p>
              <button 
                onClick={() => setSelectedProduct(null)}
                className="w-full py-2.5 bg-slate-700 hover:bg-slate-600 text-slate-200 font-semibold text-xs rounded-xl transition-colors"
              >
                Tutup Detail
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}