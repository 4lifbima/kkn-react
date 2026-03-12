import { Icon } from '@iconify/react';
import { motion } from 'motion/react';

const programs = [
  {
    icon: 'mdi:desktop-classic',
    title: 'Pelatihan Komputer',
    description: 'Edukasi dasar penggunaan perangkat lunak perkantoran dan literasi digital bagi perangkat desa dan masyarakat.'
  },
  {
    icon: 'mdi:web',
    title: 'Website Profil Desa',
    description: 'Pengembangan portal informasi digital untuk mempromosikan potensi dan transparansi informasi Desa Kayubulan.'
  },
  {
    icon: 'mdi:database-search',
    title: 'Digitalisasi Data',
    description: 'Membantu proses pendataan dan manajemen arsip desa menjadi format digital yang lebih aman dan mudah diakses.'
  },
  {
    icon: 'mdi:cellphone-link',
    title: 'Edukasi Internet Sehat',
    description: 'Sosialisasi penggunaan media sosial yang bijak dan aman bagi remaja serta masyarakat umum.'
  }
];

export default function Programs() {
  return (
    <section id="kegiatan" className="py-24 bg-white dark:bg-neutral-950 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-4 tracking-tight dark:text-white"
          >
            Program Kerja Unggulan
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto"
          >
            Inisiatif utama kami dalam mendorong transformasi digital di Desa Kayubulan.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {programs.map((program, index) => (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              key={index}
              className="group bg-white dark:bg-neutral-900 border border-gray-100 dark:border-neutral-800 p-8 rounded-[2rem] shadow-sm hover:shadow-xl hover:border-primary/30 dark:hover:border-primary/30 transition-all duration-300 hover:-translate-y-2 relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary/0 via-primary to-primary/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="w-16 h-16 rounded-2xl bg-gray-50 dark:bg-neutral-800 group-hover:bg-primary/10 flex items-center justify-center text-gray-400 dark:text-neutral-500 group-hover:text-primary transition-colors duration-300 mb-6">
                <Icon icon={program.icon} className="text-4xl" />
              </div>
              <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors duration-300 dark:text-white">
                {program.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                {program.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
