export default function Programs() {
  return (
    <section id="programs" className="section bg-neutral-900">
      <h2 className="section-title" data-aos="fade-up">
        Nuestros Programas
      </h2>

      <p className="section-subtitle" data-aos="fade-up" data-aos-delay="100">
        Entrenamientos diseñados para resultados reales, sin humo.
      </p>

      <div className="mt-16 grid md:grid-cols-3 gap-10">
        {[
          {
            title: "Fuerza Total",
            img: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438",
            desc: "Construye músculo y potencia con rutinas estructuradas.",
          },
          {
            title: "Funcional",
            img: "https://images.unsplash.com/photo-1550345332-09e3ac987658",
            desc: "Movimiento, agilidad y resistencia para la vida real.",
          },
          {
            title: "Alta Intensidad",
            img: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b",
            desc: "Quema grasa y rompe tus límites físicos y mentales.",
          },
        ].map((p, i) => (
          <div
            key={p.title}
            data-aos="fade-up"
            data-aos-delay={i * 150}
            className="group relative overflow-hidden rounded-3xl bg-neutral-800"
          >
            <img
              src={p.img}
              alt={p.title}
              className="h-64 w-full object-cover group-hover:scale-105 transition-transform duration-700"
            />

            <div className="p-8">
              <h3 className="text-2xl font-bold mb-2">{p.title}</h3>
              <p className="text-neutral-400">{p.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
