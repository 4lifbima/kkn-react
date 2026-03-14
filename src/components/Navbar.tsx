import { Icon } from '@iconify/react';
import { useState } from 'react';
import { useTheme } from '../contexts/ThemeContext';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  return (
    <nav className="fixed w-full bg-white/80 dark:bg-neutral-950/80 backdrop-blur-xl z-50 border-b border-gray-100 dark:border-neutral-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex-shrink-0 flex items-center gap-2">
            <img src="/diktiberdampak.png" alt="Logo KKN" className="w-8 h-8" />
            <img src="/ung.png" alt="Logo KKN" className="w-8" />
            <div className="flex flex-col " >
            <p className="font-display font-bold text-md tracking-tight dark:text-white">
              KKN-DESA MOLOTABU
            </p>
            <p className="text-sm -mt-1 text-gray-500 dark:text-gray-400">
              Kecamatan Kabila Bone
            </p>
            </div>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <a href="#beranda" className="text-gray-600 dark:text-gray-300 hover:text-primary dark:hover:text-primary transition-colors font-medium">Beranda</a>
            <a href="#kegiatan" className="text-gray-600 dark:text-gray-300 hover:text-primary dark:hover:text-primary transition-colors font-medium">Kegiatan</a>
            <a href="#dpl" className="text-gray-600 dark:text-gray-300 hover:text-primary dark:hover:text-primary transition-colors font-medium">DPL</a>
            <a href="#anggota" className="text-gray-600 dark:text-gray-300 hover:text-primary dark:hover:text-primary transition-colors font-medium">Anggota</a>
            
            <button 
              onClick={toggleTheme}
              className="p-2 rounded-full bg-gray-100 dark:bg-neutral-800 text-gray-600 dark:text-gray-300 hover:text-primary dark:hover:text-primary transition-colors"
              aria-label="Toggle Dark Mode"
            >
              <Icon icon={theme === 'dark' ? 'mdi:white-balance-sunny' : 'mdi:moon-and-stars'} className="text-xl" />
            </button>

            <a 
              href="#kontak" 
              className="bg-primary hover:bg-primary-hover text-white px-6 py-2.5 rounded-full font-medium transition-all duration-300 shadow-sm hover:shadow-md hover:-translate-y-0.5"
            >
              Hubungi Kami
            </a>
          </div>

          <div className="md:hidden flex items-center gap-4">
            <button 
              onClick={toggleTheme}
              className="p-2 rounded-full bg-gray-100 dark:bg-neutral-800 text-gray-600 dark:text-gray-300"
            >
              <Icon icon={theme === 'dark' ? 'mdi:white-balance-sunny' : 'mdi:moon-and-stars'} className="text-xl" />
            </button>
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-900 dark:text-white hover:text-primary p-2 focus:outline-none"
              aria-label="Toggle menu"
            >
              <Icon icon={isOpen ? "mdi:close" : "mdi:menu"} className="text-3xl" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-white dark:bg-neutral-900 border-b border-gray-100 dark:border-neutral-800 absolute w-full shadow-lg transition-colors duration-300">
          <div className="px-4 pt-2 pb-6 space-y-2">
            <a 
              href="#beranda" 
              onClick={() => setIsOpen(false)}
              className="block px-3 py-3 text-base font-medium text-gray-900 dark:text-gray-100 hover:text-primary dark:hover:text-primary hover:bg-gray-50 dark:hover:bg-neutral-800 rounded-lg"
            >
              Beranda
            </a>
            <a 
              href="#kegiatan" 
              onClick={() => setIsOpen(false)}
              className="block px-3 py-3 text-base font-medium text-gray-900 dark:text-gray-100 hover:text-primary dark:hover:text-primary hover:bg-gray-50 dark:hover:bg-neutral-800 rounded-lg"
            >
              Kegiatan
            </a>
            <a 
              href="#dpl" 
              onClick={() => setIsOpen(false)}
              className="block px-3 py-3 text-base font-medium text-gray-900 dark:text-gray-100 hover:text-primary dark:hover:text-primary hover:bg-gray-50 dark:hover:bg-neutral-800 rounded-lg"
            >
              DPL
            </a>
            <a 
              href="#anggota" 
              onClick={() => setIsOpen(false)}
              className="block px-3 py-3 text-base font-medium text-gray-900 dark:text-gray-100 hover:text-primary dark:hover:text-primary hover:bg-gray-50 dark:hover:bg-neutral-800 rounded-lg"
            >
              Anggota
            </a>
            <a 
              href="#kontak" 
              onClick={() => setIsOpen(false)}
              className="block px-3 py-3 text-base font-medium text-gray-900 dark:text-gray-100 hover:text-primary dark:hover:text-primary hover:bg-gray-50 dark:hover:bg-neutral-800 rounded-lg"
            >
              Kontak
            </a>
            <div className="pt-2">
              <a 
                href="#kontak" 
                onClick={() => setIsOpen(false)}
                className="block w-full text-center bg-primary text-white px-6 py-3 rounded-xl font-medium shadow-sm"
              >
                Hubungi Kami
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
