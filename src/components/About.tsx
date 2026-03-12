import { Icon } from '@iconify/react';
import { motion } from 'motion/react';

export default function About() {
  return (
    <section id="tentang" className="py-24 bg-gray-50/50 dark:bg-neutral-900/50 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto text-center"
        >
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-primary/10 dark:bg-primary/20 text-primary mb-8 shadow-sm">
            <Icon icon="mdi:lightbulb-on-outline" className="text-5xl" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight dark:text-white">
            Apa yang Kami Lakukan?
          </h2>
          <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 leading-relaxed">
            Misi Kelompok 2 selama KKN di Desa Kayubulan berfokus pada pemberdayaan teknologi dan pengabdian masyarakat. Kami hadir untuk menjembatani kesenjangan digital, memberikan edukasi teknologi yang tepat guna, serta membantu mengoptimalkan potensi desa melalui solusi-solusi inovatif berbasis IT.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
