import { Icon } from '@iconify/react';
import { motion } from 'motion/react';

export default function Contact() {
  return (
    <section
      id="kontak"
      className="py-24 bg-gray-50/50 dark:bg-neutral-900/50 transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-4 tracking-tight dark:text-white"
          >
            Temukan Kami
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto"
          >
            Kunjungi posko kami atau hubungi kami untuk informasi lebih lanjut.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid lg:grid-cols-2 gap-0 bg-white dark:bg-neutral-900 rounded-[2.5rem] overflow-hidden shadow-xl border border-gray-100 dark:border-neutral-800"
        >
          <div className="p-8 lg:p-12">
            <h3 className="text-2xl font-bold mb-8 dark:text-white">
              Informasi Kontak
            </h3>

            <div className="space-y-6 mb-12">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 dark:bg-primary/20 flex items-center justify-center text-primary shrink-0">
                  <Icon icon="mdi:map-marker" className="text-2xl" />
                </div>
                <div>
                  <h4 className="font-bold mb-1 dark:text-white">Alamat Posko</h4>
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                    Desa Molotabu, Kecamatan Kabila Bone
                    <br />
                    Kabupaten Bone Bolango, Gorontalo
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 dark:bg-primary/20 flex items-center justify-center text-primary shrink-0">
                  <Icon icon="mdi:email" className="text-2xl" />
                </div>
                <div>
                  <h4 className="font-bold mb-1 dark:text-white">Email</h4>
                  <p className="text-gray-600 dark:text-gray-400">
                    kkn.molotabu@ung.ac.id
                  </p>
                </div>
              </div>
            </div>

            <form className="space-y-5">
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-gray-900 dark:text-gray-300 mb-1.5"
                >
                  Nama Lengkap
                </label>
                <input
                  type="text"
                  id="name"
                  className="w-full px-4 py-3.5 rounded-xl bg-gray-50 dark:bg-neutral-800 border border-gray-200 dark:border-neutral-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                  placeholder="Masukkan nama Anda"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-gray-900 dark:text-gray-300 mb-1.5"
                >
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  className="w-full px-4 py-3.5 rounded-xl bg-gray-50 dark:bg-neutral-800 border border-gray-200 dark:border-neutral-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                  placeholder="Masukkan email Anda"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-gray-900 dark:text-gray-300 mb-1.5"
                >
                  Pesan
                </label>
                <textarea
                  id="message"
                  rows={4}
                  className="w-full px-4 py-3.5 rounded-xl bg-gray-50 dark:bg-neutral-800 border border-gray-200 dark:border-neutral-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all resize-none"
                  placeholder="Tulis pesan Anda di sini..."
                ></textarea>
              </div>

              <button
                type="button"
                className="w-full bg-primary hover:bg-primary-hover text-white px-6 py-4 rounded-xl font-bold tracking-wide transition-all duration-300 shadow-lg shadow-primary/20 hover:shadow-xl hover:-translate-y-1 flex items-center justify-center gap-2"
              >
                Kirim Pesan
                <Icon icon="mdi:send" className="text-xl" />
              </button>
            </form>
          </div>

          <div className="relative min-h-[400px] lg:min-h-full bg-gray-100 dark:bg-neutral-800">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31917.502143255715!2d123.10120698728906!3d0.46350534279884886!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x327f2bba1acbc6af%3A0x60a26ceb58d19449!2sMolotabu%2C%20Kec.%20Kabila%20Bone%2C%20Kabupaten%20Bone%20Bolango%2C%20Gorontalo!5e0!3m2!1sid!2sid!4v1773528995145!5m2!1sid!2sid"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Peta Desa Molotabu"
              className="absolute inset-0 w-full h-full"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
