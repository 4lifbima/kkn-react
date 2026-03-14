import { Icon } from '@iconify/react';
import { motion } from 'motion/react';

export default function DPL() {
  return (
    <section id="dpl" className="py-24 bg-gray-50 dark:bg-neutral-900/50 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-4 tracking-tight"
          >
            Dosen Pembimbing Lapangan
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto"
          >
            Sosok inspiratif yang membimbing dan mengarahkan program kerja kami.
          </motion.p>
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl mx-auto bg-white dark:bg-neutral-900 rounded-[2rem] shadow-2xl border border-gray-100 dark:border-neutral-800 overflow-hidden flex flex-col md:flex-row items-center p-8 md:p-12 gap-8 relative group"
        >
          {/* Decorative elements */}
          <div className="absolute top-0 right-0 w-48 h-48 bg-primary/5 dark:bg-primary/10 rounded-bl-full -z-10 transition-transform duration-500 group-hover:scale-110" />
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-orange-100/50 dark:bg-orange-900/10 rounded-tr-full -z-10 transition-transform duration-500 group-hover:scale-110" />
          
          <div className="w-48 h-48 md:w-64 md:h-64 shrink-0 rounded-full border-4 border-primary/20 dark:border-primary/30 p-2 relative">
            <div className="w-full h-full bg-gray-100 dark:bg-neutral-800 rounded-full flex items-center justify-center text-gray-400 dark:text-neutral-600 overflow-hidden">
              <Icon icon="mdi:tie" className="text-7xl md:text-9xl" />
            </div>
            <div className="absolute bottom-4 right-4 bg-primary text-white p-3 rounded-full shadow-lg shadow-primary/30">
              <Icon icon="mdi:check-decagram" className="text-2xl" />
            </div>
          </div>
          
          <div className="flex-1 text-center md:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 dark:bg-primary/20 text-primary text-sm font-bold tracking-wide uppercase mb-6">
              <Icon icon="mdi:star" className="text-lg" />
              <span>Pembimbing Utama</span>
            </div>
            <h3 className="text-3xl md:text-3xl font-bold mb-3 dark:text-white font-display">
              Muchlis Polin, S.Kom., M.Com.
            </h3>
            <p className="text-primary font-semibold text-lg mb-6">NIP. 198411222019031004</p>
            <div className="relative">
              <Icon icon="mdi:format-quote-open" className="absolute -top-4 -left-6 text-4xl text-gray-200 dark:text-neutral-800" />
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-8 relative z-10 text-lg italic">
                "Membimbing dan mengarahkan mahasiswa untuk memberikan kontribusi nyata bagi masyarakat Desa Molotabu melalui inovasi teknologi yang berkelanjutan dan tepat guna."
              </p>
            </div>
            
            <div className="flex justify-center md:justify-start gap-4">
              <a href="#" className="flex items-center gap-2 bg-gray-50 dark:bg-neutral-800 hover:bg-primary hover:text-white dark:hover:bg-primary text-gray-600 dark:text-gray-300 px-5 py-2.5 rounded-xl font-medium transition-all duration-300">
                <Icon icon="mdi:email-outline" className="text-xl" />
                <span>Email</span>
              </a>
              <a href="#" className="flex items-center gap-2 bg-gray-50 dark:bg-neutral-800 hover:bg-primary hover:text-white dark:hover:bg-primary text-gray-600 dark:text-gray-300 px-5 py-2.5 rounded-xl font-medium transition-all duration-300">
                <Icon icon="mdi:linkedin" className="text-xl" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
