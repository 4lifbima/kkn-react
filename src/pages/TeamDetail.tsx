import { useParams } from "react-router-dom";
import { teamMembers } from "../data/teamData";
import { Icon } from "@iconify/react";
import { useEffect, useState } from "react";

export default function TeamDetail() {

  const { slug } = useParams();
  const [loading, setLoading] = useState(true);

  const member = teamMembers.find((m) => m.slug === slug);

  /* Scroll Top */
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  /* Fake loading for skeleton */
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 600);

    return () => clearTimeout(timer);
  }, []);

  /* SEO */
  useEffect(() => {
    if (member) {
      document.title = `${member.name} - Tim KKN`;

      const meta = document.querySelector("meta[name='description']");
      if (meta) {
        meta.setAttribute(
          "content",
          `${member.name} merupakan ${member.role} dalam tim KKN Teknik Informatika UNG di Desa Kayubulan.`
        );
      }
    }
  }, [member]);

  if (!member) {
    return (
      <div className="py-32 text-center text-xl">
        Member tidak ditemukan
      </div>
    );
  }

  return (
    <section className="py-24 bg-white dark:bg-neutral-950 min-h-screen">

      <div className="max-w-6xl mx-auto px-6">

        {loading ? (

          /* Skeleton Loading */

          <div className="grid md:grid-cols-2 gap-10 animate-pulse">

            <div className="space-y-6">
              <div className="h-72 bg-gray-200 dark:bg-neutral-800 rounded-3xl" />
              <div className="h-10 bg-gray-200 dark:bg-neutral-800 rounded-xl w-2/3" />
              <div className="h-6 bg-gray-200 dark:bg-neutral-800 rounded-xl w-1/2" />
              <div className="h-6 bg-gray-200 dark:bg-neutral-800 rounded-xl w-1/3" />
            </div>

            <div className="space-y-6">
              <div className="h-32 bg-gray-200 dark:bg-neutral-800 rounded-2xl" />
              <div className="h-32 bg-gray-200 dark:bg-neutral-800 rounded-2xl" />
            </div>

          </div>

        ) : (

          <div className="grid md:grid-cols-2 gap-12 items-start">

            {/* LEFT PROFILE */}

            <div>

              <div className="relative bg-gradient-to-br from-primary/20 to-orange-100 dark:from-primary/10 dark:to-orange-900/20 rounded-3xl p-10 shadow-lg">

                <img
                  src={`https://ui-avatars.com/api/?name=${member.name}&background=0D8ABC&color=fff&size=256`}
                  className="w-44 h-44 rounded-full mx-auto shadow-xl border-4 border-white dark:border-neutral-900"
                />

                <div className="text-center mt-6">

                  <h1 className="text-4xl font-bold mb-2">
                    {member.name}
                  </h1>

                  <p className="text-primary font-semibold text-lg">
                    {member.role}
                  </p>

                  <p className="text-gray-500 mt-1">
                    NIM: {member.nim}
                  </p>

                  {/* SOCIAL */}

                  <div className="flex justify-center gap-4 mt-6">

                    <button className="w-11 h-11 rounded-full bg-white dark:bg-neutral-900 flex items-center justify-center shadow hover:bg-primary hover:text-white transition">
                      <Icon icon="mdi:instagram" className="text-xl" />
                    </button>

                    <button className="w-11 h-11 rounded-full bg-white dark:bg-neutral-900 flex items-center justify-center shadow hover:bg-primary hover:text-white transition">
                      <Icon icon="mdi:linkedin" className="text-xl" />
                    </button>

                    <button className="w-11 h-11 rounded-full bg-white dark:bg-neutral-900 flex items-center justify-center shadow hover:bg-primary hover:text-white transition">
                      <Icon icon="mdi:github" className="text-xl" />
                    </button>

                  </div>

                </div>

              </div>

            </div>

            {/* RIGHT CONTENT */}

            <div className="space-y-8">

              {/* BIO */}

              <div className="bg-white dark:bg-neutral-900 p-8 rounded-3xl shadow-lg border border-gray-100 dark:border-neutral-800">

                <h2 className="text-2xl font-bold mb-4">
                  Tentang
                </h2>

                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                  {member.bio}
                </p>

              </div>

              {/* SKILLS */}

              <div className="bg-white dark:bg-neutral-900 p-8 rounded-3xl shadow-lg border border-gray-100 dark:border-neutral-800">

                <h2 className="text-2xl font-bold mb-6">
                  Keahlian
                </h2>

                <div className="flex flex-wrap gap-3">

                  {member.skills.map((skill, index) => (

                    <span
                      key={index}
                      className="px-4 py-2 bg-gray-100 dark:bg-neutral-800 rounded-xl text-sm font-medium hover:bg-primary hover:text-white transition"
                    >
                      {skill}
                    </span>

                  ))}

                </div>

              </div>

              {/* CARD EXTRA */}

              <div className="bg-gradient-to-r from-primary to-orange-400 text-white p-8 rounded-3xl shadow-lg">

                <h3 className="text-xl font-semibold mb-2">
                  Tim KKN Teknik Informatika UNG
                </h3>

                <p className="opacity-90 text-sm leading-relaxed">
                  Bersama membangun inovasi digital dan pemberdayaan masyarakat 
                  Desa Kayubulan melalui teknologi dan kolaborasi mahasiswa.
                </p>

              </div>

            </div>

          </div>

        )}

      </div>

    </section>
  );
}
