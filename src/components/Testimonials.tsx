
import { motion, type Variants } from 'framer-motion';

const testimonials = [
  {
    name: "María González",
    role: "CEO",
    company: "StartupMX",
    avatar: "/avatar-1.jpg",
    text: "Desde que me uní a este coworking, mi productividad aumentó un 40%. El ambiente es increíble y la comunidad que han construido no tiene comparación.",
    rating: 5,
    tag: "Productividad",
    since: "Miembro desde 2023",
  },
  {
    name: "Carlos Méndez",
    role: "Designer Freelance",
    company: "Independiente",
    avatar: "/avatar-2.jpg",
    text: "El diseño del espacio es impecable. Cada detalle está pensado para inspirar creatividad. La conexión de internet es la mejor que he tenido en cualquier coworking.",
    rating: 5,
    tag: "Creatividad",
    since: "Miembro desde 2022",
  },
  {
    name: "Ana Ruiz",
    role: "Fundadora",
    company: "TechLab",
    avatar: "/avatar-3.jpg",
    text: "Montamos nuestra oficina privada aquí y fue la mejor decisión. El equipo de soporte es excepcional y las instalaciones son de primer nivel.",
    rating: 5,
    tag: "Empresas",
    since: "Miembro desde 2021",
  },
  {
    name: "Diego Herrera",
    role: "CTO",
    company: "DevCore",
    avatar: "/avatar-1.jpg",
    text: "La infraestructura tecnológica es simplemente perfecta. Internet simétrico de 1Gbps y soporte técnico disponible siempre. Imprescindible para nuestro equipo.",
    rating: 5,
    tag: "Tecnología",
    since: "Miembro desde 2023",
  },
  {
    name: "Laura Sánchez",
    role: "Marketing Manager",
    company: "BrandUp",
    avatar: "/avatar-2.jpg",
    text: "Las salas de reuniones son increíbles. Cada presentación con clientes se convierte en una experiencia premium que nos diferencia de la competencia.",
    rating: 5,
    tag: "Reuniones",
    since: "Miembro desde 2022",
  },
];

const stats = [
  { number: "98%", label: "Satisfacción" },
  { number: "500+", label: "Miembros" },
  { number: "4.9", label: "Valoración" },
];

const StarIcon = () => (
  <svg className="w-4 h-4 text-[#c9a84c]" fill="currentColor" viewBox="0 0 20 20">
    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
  </svg>
);

const QuoteIcon = ({ className }: { className: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
  </svg>
);

// Variantes de animación
const fadeUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.12, ease: 'easeOut' },
  }),
};

const fadeRight: Variants = {
  hidden: { opacity: 0, x: -50 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, ease: 'easeOut' },
  },
};

const fadeLeft: Variants = {
  hidden: { opacity: 0, x: 50 },
  visible: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: 'easeOut' },
  }),
};

const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
};

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-[#111111] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">

        {/* HEADER */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-10 mb-16">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeRight}
          >
            <p className="text-[#c9a84c] tracking-[0.3em] uppercase text-xs font-medium mb-4">
              Testimonios
            </p>
            <div className="w-12 h-px bg-[#c9a84c] mb-5"></div>
            <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight">
              Lo que dicen<br />
              <span className="text-[#c9a84c] italic">nuestros miembros</span>
            </h2>
          </motion.div>

          {/* Stats */}
          <div className="flex gap-8 lg:gap-12">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                className="text-center"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                custom={i}
              >
                <p className="text-[#c9a84c] text-4xl font-bold">{s.number}</p>
                <p className="text-gray-500 text-xs tracking-widest uppercase mt-1">{s.label}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">

          {/* Card grande */}
          <motion.div
            className="lg:row-span-2 bg-[#0a0a0a] border border-white/5 rounded-2xl p-8 flex flex-col justify-between group"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeRight}
            whileHover={{
              borderColor: 'rgba(201,168,76,0.25)',
              transition: { duration: 0.3 },
            }}
          >
            <div>
              <QuoteIcon className="w-10 h-10 text-[#c9a84c]/20 mb-6 group-hover:text-[#c9a84c]/40 transition-colors duration-500" />
              <span className="inline-block bg-[#c9a84c]/10 text-[#c9a84c] text-[10px] font-bold tracking-widest uppercase px-3 py-1 rounded-full mb-5">
                {testimonials[0].tag}
              </span>
              <p className="text-gray-300 text-lg leading-relaxed italic">
                "{testimonials[0].text}"
              </p>
            </div>
            <div>
              <div className="flex gap-1 mb-5">
                {Array(testimonials[0].rating).fill(0).map((_, i) => <StarIcon key={i} />)}
              </div>
              <div className="flex items-center gap-4">
                <motion.img
                  src={testimonials[0].avatar}
                  alt={testimonials[0].name}
                  className="w-14 h-14 rounded-full object-cover border-2 border-[#c9a84c]/30"
                  loading="lazy"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.3 }}
                />
                <div>
                  <p className="text-white font-bold text-base">{testimonials[0].name}</p>
                  <p className="text-[#c9a84c] text-xs">{testimonials[0].role} · {testimonials[0].company}</p>
                  <p className="text-gray-600 text-[11px] mt-0.5">{testimonials[0].since}</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Cards normales */}
          {testimonials.slice(1, 5).map((t, i) => (
            <motion.div
              key={t.name}
              className="bg-[#0a0a0a] border border-white/5 rounded-2xl p-6 flex flex-col justify-between group"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeLeft}
              custom={i}
              whileHover={{
                borderColor: 'rgba(201,168,76,0.25)',
                y: -4,
                transition: { duration: 0.3 },
              }}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="inline-block bg-[#c9a84c]/10 text-[#c9a84c] text-[10px] font-bold tracking-widest uppercase px-3 py-1 rounded-full">
                    {t.tag}
                  </span>
                  <QuoteIcon className="w-7 h-7 text-[#c9a84c]/15 group-hover:text-[#c9a84c]/30 transition-colors duration-500" />
                </div>
                <p className="text-gray-400 text-sm leading-relaxed italic">
                  "{t.text}"
                </p>
              </div>
              <div className="mt-5">
                <div className="flex gap-1 mb-4">
                  {Array(t.rating).fill(0).map((_, j) => (
                    <svg key={j} className="w-3.5 h-3.5 text-[#c9a84c]" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <div className="flex items-center gap-3 pt-4 border-t border-white/5">
                  <motion.img
                    src={t.avatar}
                    alt={t.name}
                    className="w-10 h-10 rounded-full object-cover border-2 border-[#c9a84c]/20"
                    loading="lazy"
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.3 }}
                  />
                  <div>
                    <p className="text-white font-semibold text-sm">{t.name}</p>
                    <p className="text-[#c9a84c] text-xs">{t.role} · {t.company}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* BOTTOM BAR */}
        <motion.div
          className="mt-8 p-6 rounded-2xl bg-[#0a0a0a] border border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={scaleIn}
        >
          <div className="flex items-center gap-4">
            <div className="flex -space-x-3">
              {['/avatar-1.jpg', '/avatar-2.jpg', '/avatar-3.jpg'].map((a, i) => (
                <motion.img
                  key={i}
                  src={a}
                  alt="member"
                  className="w-9 h-9 rounded-full border-2 border-[#111111] object-cover"
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.4 }}
                />
              ))}
              <div className="w-9 h-9 rounded-full border-2 border-[#111111] bg-[#c9a84c] flex items-center justify-center text-[#0a0a0a] text-xs font-bold">
                +
              </div>
            </div>
            <p className="text-gray-400 text-sm">
              <span className="text-white font-semibold">500+ profesionales</span> ya confían en nosotros
            </p>
          </div>

          <motion.a
            href="#contact" 
            className="inline-flex items-center gap-2 bg-[#c9a84c] text-[#0a0a0a] font-semibold px-6 py-3 text-xs tracking-widest uppercase rounded-xl shrink-0"
            whileHover={{ backgroundColor: '#e2c47a', scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.2 }}
          >
            Únete ahora
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </motion.a>
        </motion.div>

      </div>
    </section>
  );
}