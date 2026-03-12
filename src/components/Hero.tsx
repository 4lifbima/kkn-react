import { Icon } from '@iconify/react';
import { motion } from 'motion/react';

export default function Hero() {
  return (
    <section id="beranda" className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-white dark:bg-neutral-950 transition-colors duration-300">
      {/* Grid Background - Opacity increased */}
      <div className="absolute inset-0 bg-grid-pattern [mask-image:linear-gradient(to_bottom,white,transparent)] dark:[mask-image:linear-gradient(to_bottom,black,transparent)] opacity-100" />
      
      {/* Top Glow Blob (Menyenter dari atas) */}
      <div className="absolute top-0 inset-x-0 flex justify-center pointer-events-none -z-10">
        <div className="w-[150%] max-w-[1000px] h-[400px] bg-primary/30 dark:bg-primary/40 blur-[120px] rounded-[100%] -translate-y-[50%]" />
      </div>
      <div className="absolute top-0 inset-x-0 h-[600px] bg-gradient-to-b from-primary/10 dark:from-primary/15 to-transparent pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 dark:bg-primary/20 text-primary font-medium text-sm mb-6 border border-primary/10">
              <Icon icon="mdi:sparkles" className="text-lg" />
              <span>Pengabdian Masyarakat 2024</span>
            </div>
            <h1 className="text-5xl lg:text-7xl font-bold leading-[1.1] tracking-tight mb-6 dark:text-white">
              KKN Teknik Informatika UNG
              <span className="block text-primary mt-2">Mengabdi di Desa Kayubulan</span>
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-8 leading-relaxed max-w-xl">
              Mewujudkan transformasi digital dan pemberdayaan masyarakat melalui inovasi teknologi. Bersama membangun Desa Kayubulan yang lebih maju, cerdas, dan terhubung.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href="#kegiatan" 
                className="inline-flex justify-center items-center gap-2 bg-primary hover:bg-primary-hover text-white px-8 py-4 rounded-full font-medium transition-all duration-300 shadow-lg shadow-primary/30 hover:shadow-xl hover:-translate-y-1"
              >
                Jelajahi Kegiatan
                <Icon icon="mdi:arrow-right" className="text-xl" />
              </a>
              <a 
                href="#tentang" 
                className="inline-flex justify-center items-center gap-2 bg-white dark:bg-neutral-900 border border-gray-200 dark:border-neutral-800 hover:border-gray-300 dark:hover:border-neutral-700 hover:bg-gray-50 dark:hover:bg-neutral-800 text-gray-900 dark:text-white px-8 py-4 rounded-full font-medium transition-all duration-300"
              >
                Profil Desa
              </a>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="relative lg:ml-auto w-full max-w-lg mx-auto lg:max-w-none"
          >
            <div className="relative aspect-square md:aspect-[4/3] lg:aspect-square rounded-[2.5rem] overflow-hidden shadow-2xl border border-gray-100 dark:border-neutral-800">
              <img 
                src="https://picsum.photos/seed/village/800/800" 
                alt="Ilustrasi Desa Kayubulan" 
                className="object-cover w-full h-full hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
              
              {/* Floating badge */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                className="absolute bottom-6 left-6 bg-white/90 dark:bg-neutral-900/90 backdrop-blur-md p-4 rounded-2xl shadow-xl flex items-center gap-4 border border-white/20 dark:border-neutral-700/50"
              >
                <div className="w-12 h-12 bg-primary/10 dark:bg-primary/20 rounded-full flex items-center justify-center text-primary">
                  <Icon icon="mdi:map-marker-radius" className="text-2xl" />
                </div>
                <div>
                  <p className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Lokasi</p>
                  <p className="font-display font-bold text-gray-900 dark:text-white">Desa Kayubulan</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
