import { motion } from "motion/react";
import { useNavigate } from "react-router-dom";
import { teamMembers } from "../data/teamData";

export default function Team() {

  const navigate = useNavigate();

  return (
    <section id="anggota" className="py-24 bg-white dark:bg-neutral-950">
      <div className="max-w-7xl mx-auto px-4">

        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">
            Kenali Tim Kami
          </h2>

          <p className="text-gray-500">
            Mahasiswa Teknik Informatika UNG yang berdedikasi untuk Desa Molotabu.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">

          {teamMembers.map((member, index) => (

            <motion.div
              key={index}
              whileHover={{ y: -8 }}
              onClick={() => navigate(`/team/${member.slug}`)}
              className="cursor-pointer bg-white dark:bg-neutral-900 p-8 rounded-3xl shadow hover:shadow-xl transition"
            >

              <img
                src={member.img || `https://ui-avatars.com/api/?name=${member.name}&background=0D8ABC&color=fff&size=256`}
                alt={member.name}
                className="w-42 h-42 mx-auto rounded-full mb-4"
              />

              <h3 className="pt-2 text-xl font-bold text-center">
                {member.name}
              </h3>

              <p className="text-primary text-center text-sm">
                {member.role}
              </p>

              <p className="text-gray-500 text-center text-sm">
                {member.nim}
              </p>

            </motion.div>

          ))}

        </div>
      </div>
    </section>
  );
}