import { Icon } from '@iconify/react';

export default function Footer() {
  return (
    <footer className="bg-white dark:bg-neutral-950 border-t border-gray-100 dark:border-neutral-800 py-12 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <img src="/diktiberdampak.png" alt="Logo KKN" className="w-6 h-6" />
            <img src="/ung.png" alt="Logo KKN" className="w-6 h-6" />
            <div>

            <p className="font-display font-bold text-md tracking-tight dark:text-white">
              KKN-DESA MOLOTABU
            </p>
            <p className="text-sm -mt-1 text-gray-500 dark:text-gray-400">
              Kecamatan Kabila Bone
            </p>
            </div>
          </div>
          
          <p className="text-gray-500 dark:text-gray-400 text-center md:text-left text-sm font-medium">
            &copy; {new Date().getFullYear()} KKN Teknik Informatika UNG Kelompok 2. Hak Cipta Dilindungi.
          </p>
          
          <div className="flex items-center gap-4">
            <a href="#" className="w-10 h-10 rounded-full bg-gray-50 dark:bg-neutral-900 flex items-center justify-center text-gray-400 dark:text-gray-500 hover:bg-primary hover:text-white dark:hover:bg-primary dark:hover:text-white transition-all duration-300" aria-label="Facebook">
              <Icon icon="mdi:facebook" className="text-xl" />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-gray-50 dark:bg-neutral-900 flex items-center justify-center text-gray-400 dark:text-gray-500 hover:bg-primary hover:text-white dark:hover:bg-primary dark:hover:text-white transition-all duration-300" aria-label="Instagram">
              <Icon icon="mdi:instagram" className="text-xl" />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-gray-50 dark:bg-neutral-900 flex items-center justify-center text-gray-400 dark:text-gray-500 hover:bg-primary hover:text-white dark:hover:bg-primary dark:hover:text-white transition-all duration-300" aria-label="YouTube">
              <Icon icon="mdi:youtube" className="text-xl" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
