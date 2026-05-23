// Restaurante Miramar — Punta Umbría
// Single-app React prototype with all sections.

const { useState, useEffect, useRef, useMemo } = React;

/* ============================================================
 *  Reveal-on-scroll wrapper
 * ============================================================ */
function Reveal({ children, delay = 0, as: As = "div", className = "" }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); io.disconnect(); } },
      { threshold: 0.12 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <As ref={ref} className={`reveal ${visible ? "in" : ""} ${className}`} style={{ transitionDelay: delay + "ms" }}>
      {children}
    </As>
  );
}

/* ============================================================
 *  Tiny icon set (line, 1.5 stroke)
 * ============================================================ */
const Icon = ({ name, size = 22 }) => {
  const s = size;
  const common = { width: s, height: s, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round", strokeLinejoin: "round" };
  switch (name) {
    case "wave":
      return <svg {...common}><path d="M2 12c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2"/><path d="M2 17c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2"/></svg>;
    case "fish":
      return <svg {...common}><path d="M6 12c3-5 9-6 14-5-1 5-2 9-6 11s-7 0-8-3l-3 2 1-5-1-5 3 2c-1 1 0 2 0 3z"/><circle cx="16" cy="10" r=".8" fill="currentColor"/></svg>;
    case "anchor":
      return <svg {...common}><circle cx="12" cy="6" r="2"/><path d="M12 8v13"/><path d="M5 14a7 7 0 0 0 14 0"/><path d="M8 12H5v2"/><path d="M16 12h3v2"/></svg>;
    case "umbrella":
      return <svg {...common}><path d="M3 12a9 9 0 0 1 18 0z"/><path d="M12 12v7a2 2 0 0 1-4 0"/></svg>;
    case "car":
      return <svg {...common}><path d="M3 13l2-5a3 3 0 0 1 3-2h8a3 3 0 0 1 3 2l2 5"/><path d="M3 13v5h2a2 2 0 0 0 2-2v-1h10v1a2 2 0 0 0 2 2h2v-5"/><circle cx="7" cy="15" r="1"/><circle cx="17" cy="15" r="1"/></svg>;
    case "people":
      return <svg {...common}><circle cx="9" cy="9" r="3"/><circle cx="17" cy="10" r="2.5"/><path d="M3 19c0-3 3-5 6-5s6 2 6 5"/><path d="M14 17c.3-2 2-3 4-3"/></svg>;
    case "bag":
      return <svg {...common}><path d="M6 7h12l-1 13a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2z"/><path d="M9 7V5a3 3 0 0 1 6 0v2"/></svg>;
    case "calendar":
      return <svg {...common}><rect x="3.5" y="5" width="17" height="16" rx="2"/><path d="M8 3v4M16 3v4M3.5 10h17"/></svg>;
    case "phone":
      return <svg {...common}><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A15 15 0 0 1 3 6a2 2 0 0 1 2-2z"/></svg>;
    case "pin":
      return <svg {...common}><path d="M12 22s7-7 7-13a7 7 0 0 0-14 0c0 6 7 13 7 13z"/><circle cx="12" cy="9" r="2.5"/></svg>;
    case "clock":
      return <svg {...common}><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>;
    case "star":
      return <svg {...common} fill="currentColor" stroke="none"><path d="M12 17.3l-5.2 3 1-5.8L3.6 10l5.8-.8L12 4l2.6 5.2 5.8.8-4.2 4.5 1 5.8z"/></svg>;
    case "quote":
      return <svg {...common}><path d="M7 11c0-3 2-5 4-5"/><path d="M7 11h3v6H4v-3c0-1.1.4-2 1-2.5"/><path d="M15 11c0-3 2-5 4-5"/><path d="M15 11h3v6h-6v-3c0-1.1.4-2 1-2.5"/></svg>;
    case "arrow":
      return <svg {...common}><path d="M5 12h14M13 6l6 6-6 6"/></svg>;
    case "ig":
      return <svg {...common}><rect x="3.5" y="3.5" width="17" height="17" rx="4.5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r=".8" fill="currentColor"/></svg>;
    case "fb":
      return <svg {...common}><path d="M14 22V13h3l.5-4H14V6.5c0-1.2.4-2 2.1-2H18V1.2C17.7 1.1 16.7 1 15.4 1 12.8 1 11 2.6 11 5.9V9H8v4h3v9z" fill="currentColor" stroke="none"/></svg>;
    case "wa":
      return <svg {...common}><path d="M3 21l1.7-5.2A9 9 0 1 1 8.2 19.3z"/><path d="M8.5 9.5c0 4 4 7 7 7l1.5-1.5-2.5-1-1 1c-1.2-.5-2.5-1.8-3-3l1-1-1-2.5z"/></svg>;
    case "menu":
      return <svg {...common}><path d="M4 7h16M4 12h16M4 17h16"/></svg>;
    case "close":
      return <svg {...common}><path d="M6 6l12 12M18 6L6 18"/></svg>;
    case "leaf":
      return <svg {...common}><path d="M20 4c0 8-5 14-13 14H4c0-9 7-14 16-14z"/><path d="M4 20c4-6 8-9 14-10"/></svg>;
    case "download":
      return <svg {...common}><path d="M12 4v12m0 0l-4-4m4 4l4-4M5 20h14"/></svg>;
    default: return null;
  }
};

/* ============================================================
 *  HEADER
 * ============================================================ */
function Header({ onReserve }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    ["Inicio", "#inicio"],
    ["Historia", "#historia"],
    ["Especialidades", "#especialidades"],
    ["Carta", "#carta"],
    ["Experiencia", "#experiencia"],
    ["Reseñas", "#resenas"],
    ["Galería", "#galeria"],
    ["Contacto", "#contacto"],
  ];

  return (
    <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
      <a href="#inicio" className="brand">
        <img src="img/logo-white.png" alt="Restaurante Miramar" className="brand__logo brand__logo--light"/>
        <img src="img/logo-transparent.png" alt="" aria-hidden="true" className="brand__logo brand__logo--dark"/>
      </a>

      <nav className={`site-nav ${open ? "is-open" : ""}`} onClick={() => setOpen(false)}>
        {links.map(([l, h]) => (<a key={h} href={h}>{l}</a>))}
      </nav>

      <div className="header-cta">
        <a href="tel:+34959311243" className="btn btn--ghost btn--sm"><Icon name="phone" size={16}/> Llamar</a>
        <button className="btn btn--gold btn--sm" onClick={onReserve}>Reservar mesa</button>
        <button className="hamburger" onClick={() => setOpen(o => !o)} aria-label="Menú">
          <Icon name={open ? "close" : "menu"}/>
        </button>
      </div>
    </header>
  );
}

/* ============================================================
 *  HERO
 * ============================================================ */
function Hero({ onReserve }) {
  return (
    <section id="inicio" className="hero">
      <div className="hero__image" style={{ backgroundImage: "url(img/hero-beach.png)" }} aria-hidden="true"></div>
      <div className="hero__scrim"></div>
      <div className="hero__content">
        <Reveal>
          <span className="eyebrow eyebrow--light">Restaurante · Chiringuito · Desde 1991</span>
        </Reveal>
        <Reveal delay={120}>
          <h1 className="display">
            Cocina marinera<br/>
            <em>frente al Atlántico</em>
          </h1>
        </Reveal>
        <Reveal delay={220}>
          <p className="hero__sub">
            Pescado fresco, marisco de Huelva y recetas tradicionales andaluzas,
            servidos en primera línea de playa en Punta Umbría.
          </p>
        </Reveal>
        <Reveal delay={320}>
          <div className="hero__actions">
            <button className="btn btn--gold" onClick={onReserve}>Reservar mesa <Icon name="arrow" size={16}/></button>
            <a className="btn btn--outline-light" href="#carta">Ver carta</a>
            <a className="btn btn--ghost-light" href="#contacto">Cómo llegar</a>
          </div>
        </Reveal>
        <Reveal delay={420}>
          <ul className="hero__badges">
            <li><Icon name="star" size={14}/> 4,4 / 5 en Google</li>
            <li><Icon name="wave" size={16}/> Primera línea de playa</li>
            <li><Icon name="fish" size={16}/> Producto fresco del día</li>
            <li>20 – 30 € por persona</li>
          </ul>
        </Reveal>
      </div>
      <a className="hero__scroll" href="#historia" aria-label="Bajar">
        <span></span>
      </a>
    </section>
  );
}

/* ============================================================
 *  HISTORIA / BIENVENIDOS
 * ============================================================ */
function Historia() {
  const cards = [
    { icon: "fish", title: "Producto fresco de Huelva", text: "Pescado de lonja, marisco de la costa onubense y verduras de la huerta." },
    { icon: "leaf", title: "Cocina tradicional andaluza", text: "Frituras, guisos marineros, arroces y recetas de toda la vida." },
    { icon: "wave", title: "Vistas al Atlántico", text: "Una mesa en primera línea, brisa marina y la mejor sobremesa de Punta Umbría." },
  ];
  return (
    <section id="historia" className="section section--paper">
      <div className="container historia">
        <Reveal className="historia__intro">
          <span className="eyebrow">Bienvenidos a Miramar</span>
          <h2 className="h-display">El sabor de Huelva,<br/><em>frente al Atlántico.</em></h2>
          <p className="lead">
            Abrimos nuestras puertas en 1991 junto al mar para compartir lo mejor de la cocina
            tradicional andaluza. Pescados, mariscos, guisos, arroces y postres caseros para
            disfrutar sin prisas, con la arena a unos pasos y el mar como vista.
          </p>
          <div className="historia__sign">
            <span className="sign__mark">—</span>
            <span>Familia Miramar · Punta Umbría</span>
          </div>
        </Reveal>

        <div className="historia__grid">
          {cards.map((c, i) => (
            <Reveal key={c.title} delay={i * 90}>
              <article className="feature-card">
                <div className="feature-card__icon"><Icon name={c.icon}/></div>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================================
 *  ESPECIALIDADES
 * ============================================================ */
function Especialidades() {
  const dishes = [
    { img: "img/coquinas.png",  name: "Coquinas y chirlas", tag: "Clásico Miramar", desc: "Al ajillo, en su jugo. La forma más limpia de empezar." },
    { img: "img/paella.png",    name: "Paella", tag: "Recomendado", desc: "Pollo, mariscos y verduras. Sólo para compartir." },
    { img: "img/fritura.png",   name: "Pescado en adobo",  tag: "Producto de la casa", desc: "Filetitos en adobo casero, marinados y fritos al momento." },
    { img: "img/lenguado.png",  name: "Lenguado a la plancha", tag: "Recomendado", desc: "Pieza grande, plancha y patata panadera." },
    { img: "img/pulpo.png",     name: "Pulpo a la gallega", tag: "Clásico", desc: "Cachelos, pimentón de la Vera y AOVE." },
    { img: "img/jamon.png",     name: "Jamón ibérico de bellota", tag: "Producto de la casa", desc: "D.O. de bellota cortado al momento. 60 / 100 gr." },
  ];

  return (
    <section id="especialidades" className="section section--cream">
      <div className="container">
        <Reveal className="section-head">
          <span className="eyebrow">Especialidades de la casa</span>
          <h2 className="h-display">Platos que <em>nos definen</em></h2>
          <p className="lead lead--center">
            Una pequeña selección de los favoritos de Miramar. Producto fresco, recetas
            tradicionales y temporada — porque lo bueno no necesita disfraz.
          </p>
        </Reveal>

        <div className="dishes">
          {dishes.map((d, i) => (
            <Reveal key={d.name} delay={(i % 3) * 90}>
              <article className="dish">
                <div className="dish__photo">
                  <img src={d.img} alt={d.name} loading="lazy"/>
                  <span className="dish__tag">{d.tag}</span>
                </div>
                <h3>{d.name}</h3>
                <p>{d.desc}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================================
 *  CARTA — tabs
 * ============================================================ */
function Carta() {
  const data = window.CARTA || [];
  const [activeId, setActiveId] = useState(data[0]?.id);
  const active = data.find(c => c.id === activeId) || data[0];

  return (
    <section id="carta" className="section section--ink">
      <div className="container">
        <Reveal className="section-head section-head--light">
          <span className="eyebrow eyebrow--light">Nuestra carta</span>
          <h2 className="h-display h-display--light">Pescados, mariscos, <em>guisos y arroces</em></h2>
          <p className="lead lead--light lead--center">
            Una carta tradicional andaluza con producto fresco del día. Los precios pueden
            variar según mercado.
          </p>
        </Reveal>

        <Reveal>
          <div className="carta-tabs" role="tablist">
            {data.map(c => (
              <button
                key={c.id}
                role="tab"
                aria-selected={c.id === activeId}
                className={`carta-tab ${c.id === activeId ? "is-active" : ""}`}
                onClick={() => setActiveId(c.id)}
              >{c.title}</button>
            ))}
          </div>
        </Reveal>

        <Reveal>
          <div className="carta-panel" key={active.id}>
            {active.note && <p className="carta-panel__note">{active.note}</p>}
            <ul className="carta-list">
              {active.items.map(it => (
                <li key={it.name} className="carta-row">
                  <div className="carta-row__main">
                    <h4>
                      {it.name}
                      {it.tag && <span className="carta-row__tag">{it.tag}</span>}
                    </h4>
                    {it.desc && <p>{it.desc}</p>}
                  </div>
                  <span className="carta-row__dots" aria-hidden="true"></span>
                  <span className="carta-row__price">{it.price || "—"}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ============================================================
 *  EXPERIENCIA
 * ============================================================ */
function Experiencia() {
  const features = [
    { icon: "wave",     label: "Frente al mar" },
    { icon: "people",   label: "Ambiente familiar" },
    { icon: "umbrella", label: "Terraza con vistas" },
    { icon: "car",      label: "Aparcamiento" },
    { icon: "calendar", label: "Reservas online" },
    { icon: "bag",      label: "Para llevar" },
  ];
  return (
    <section id="experiencia" className="section section--cream experiencia">
      <div className="container experiencia__wrap">
        <Reveal className="experiencia__copy">
          <span className="eyebrow">Experiencia Miramar</span>
          <h2 className="h-display">Comer frente al mar<br/><em>sabe diferente.</em></h2>
          <p className="lead">
            Una comida en Miramar es una sobremesa junto al Atlántico: el sonido de la playa,
            una mesa familiar, una copa de vino frío y el sabor del producto recién hecho.
            Sin prisas. Como debe ser.
          </p>
          <div className="experiencia__features">
            {features.map(f => (
              <div key={f.label} className="feature-chip">
                <Icon name={f.icon} size={18}/>
                <span>{f.label}</span>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal className="experiencia__media" delay={120}>
          <div className="stack-img stack-img--big">
            <img src="img/hero-beach.png" alt="Restaurante Miramar en la playa"/>
          </div>
          <div className="stack-img stack-img--small">
            <img src="img/coquinas.png" alt="Coquinas"/>
          </div>
          <div className="stack-tag">
            <span className="stack-tag__num">33</span>
            <span className="stack-tag__txt">años junto al Atlántico</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ============================================================
 *  RESEÑAS
 * ============================================================ */
function Reseñas() {
  const reviews = [
    {
      stars: 5,
      text: "Excelente pescado y marisco, buen trato y ubicación inmejorable. Las coquinas y la corvina al Miramar, de diez.",
      name: "M. Domínguez", when: "Hace 2 semanas",
    },
    {
      stars: 5,
      text: "Muy buena atención, gran variedad de platos y ambiente precioso cerca de la playa. Repetiremos seguro.",
      name: "Laura R.", when: "Hace 1 mes",
    },
    {
      stars: 4,
      text: "Un clásico de Punta Umbría para comer producto fresco frente al mar. La tarta Miramar es obligatoria.",
      name: "Javier S.", when: "Hace 3 semanas",
    },
  ];

  return (
    <section id="resenas" className="section section--paper">
      <div className="container resenas">
        <Reveal className="resenas__head">
          <div>
            <span className="eyebrow">Reseñas</span>
            <h2 className="h-display">Lo que cuentan <em>nuestros clientes</em></h2>
          </div>
          <div className="resenas__stat">
            <div className="resenas__score">4,4<span>/5</span></div>
            <div className="resenas__stars">
              {[1,2,3,4,5].map(i => <Icon key={i} name="star" size={18}/>)}
            </div>
            <div className="resenas__count">+1.500 reseñas en Google</div>
            <a className="btn btn--ghost btn--sm" href="https://www.google.com/search?q=Restaurante+Miramar+Punta+Umbria" target="_blank" rel="noopener">Ver reseñas</a>
          </div>
        </Reveal>

        <div className="resenas__grid">
          {reviews.map((r, i) => (
            <Reveal key={i} delay={i * 90}>
              <blockquote className="review">
                <div className="review__quote"><Icon name="quote"/></div>
                <div className="review__stars">
                  {[1,2,3,4,5].map(s => <Icon key={s} name="star" size={14}/>)}
                </div>
                <p>{r.text}</p>
                <footer>
                  <span className="review__name">{r.name}</span>
                  <span className="review__when">{r.when}</span>
                </footer>
              </blockquote>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================================
 *  RESERVAS
 * ============================================================ */
function ReservaForm({ formRef }) {
  const [form, setForm] = useState({
    nombre: "", tel: "", email: "",
    fecha: "", hora: "13:30", pax: 2,
    pref: "indiferente", notas: "",
  });
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const submit = (e) => {
    e.preventDefault();
    setError("");
    if (!form.nombre.trim() || !form.tel.trim() || !form.fecha) {
      setError("Por favor, completa nombre, teléfono y fecha.");
      return;
    }
    setSent(true);
  };

  if (sent) {
    return (
      <div className="reserva-confirm" ref={formRef}>
        <div className="reserva-confirm__ico"><Icon name="anchor"/></div>
        <h3>¡Gracias, {form.nombre.split(" ")[0]}!</h3>
        <p>
          Hemos recibido tu solicitud de reserva para <strong>{form.pax}</strong> personas el{" "}
          <strong>{form.fecha}</strong> a las <strong>{form.hora}</strong>.<br/>
          Te confirmaremos por teléfono en breve al <strong>{form.tel}</strong>.
        </p>
        <button className="btn btn--ghost btn--sm" onClick={() => setSent(false)}>Hacer otra reserva</button>
      </div>
    );
  }

  return (
    <form className="reserva-form" onSubmit={submit} ref={formRef} noValidate>
      <div className="field field--span-2">
        <label>Nombre completo</label>
        <input type="text" placeholder="Tu nombre" value={form.nombre} onChange={e=>set("nombre", e.target.value)}/>
      </div>
      <div className="field">
        <label>Teléfono</label>
        <input type="tel" placeholder="600 00 00 00" value={form.tel} onChange={e=>set("tel", e.target.value)}/>
      </div>
      <div className="field">
        <label>Email</label>
        <input type="email" placeholder="tucorreo@email.com" value={form.email} onChange={e=>set("email", e.target.value)}/>
      </div>
      <div className="field">
        <label>Fecha</label>
        <input type="date" value={form.fecha} onChange={e=>set("fecha", e.target.value)}/>
      </div>
      <div className="field">
        <label>Hora</label>
        <select value={form.hora} onChange={e=>set("hora", e.target.value)}>
          {["13:00","13:30","14:00","14:30","15:00","15:30","20:00","20:30","21:00","21:30"].map(h =>
            <option key={h}>{h}</option>)}
        </select>
      </div>
      <div className="field">
        <label>Comensales</label>
        <div className="pax-stepper">
          <button type="button" onClick={() => set("pax", Math.max(1, form.pax-1))}>−</button>
          <span>{form.pax}</span>
          <button type="button" onClick={() => set("pax", Math.min(20, form.pax+1))}>+</button>
        </div>
      </div>
      <div className="field field--span-2">
        <label>Preferencia</label>
        <div className="seg">
          {[["salon", "Salón"], ["indiferente", "Indiferente"]].map(([v,l]) =>
            <button key={v} type="button" className={form.pref === v ? "is-on" : ""} onClick={()=>set("pref", v)}>{l}</button>)}
        </div>
        <span className="field-hint">En terraza no se admiten reservas, se asignan por orden de llegada.</span>
      </div>
      <div className="field field--span-2">
        <label>Comentarios <span className="opt">(opcional)</span></label>
        <textarea rows="3" placeholder="Celebraciones, alergias, sillas para niños…" value={form.notas} onChange={e=>set("notas", e.target.value)}/>
      </div>

      {error && <div className="form-error">{error}</div>}

      <div className="reserva-actions">
        <button type="submit" className="btn btn--gold btn--block">Reservar mesa</button>
        <p className="reserva-call">
          También puedes llamarnos al <a href="tel:+34959311243"><strong>959 31 12 43</strong></a>
        </p>
      </div>
    </form>
  );
}

function Reservas({ formRef }) {
  return (
    <section id="reservas" className="section section--paper reservas">
      <div className="container reservas__wrap">
        <Reveal className="reservas__copy">
          <span className="eyebrow">Reservas</span>
          <h2 className="h-display">Reserva tu mesa<br/><em>en Miramar</em></h2>
          <p className="lead">
            Te recomendamos reservar con antelación, especialmente fines de semana, festivos
            y temporada alta. Si prefieres confirmar de viva voz, estaremos encantados de
            atenderte por teléfono.
          </p>
          <ul className="reservas__list">
            <li><Icon name="clock"/> Reservas para comidas y cenas</li>
            <li><Icon name="people"/> Grupos y celebraciones hasta 20 personas</li>
            <li><Icon name="leaf"/> Opciones sin gluten · accesible para sillas de ruedas</li>
          </ul>
        </Reveal>
        <Reveal delay={120}>
          <ReservaForm formRef={formRef}/>
        </Reveal>
      </div>
    </section>
  );
}

/* ============================================================
 *  GALERÍA
 * ============================================================ */
function Galeria() {
  const items = [
    { src: "img/hero-beach.png", caption: "Frente al mar" },
    { src: "img/coquinas.png", caption: "Coquinas" },
    { src: "img/jamon.png", caption: "Jamón ibérico" },
    { src: "img/paella.png", caption: "Paella" },
    { src: "img/pulpo.png", caption: "Pulpo a la gallega" },
    { src: "img/lenguado.png", caption: "Lenguado" },
    { src: "img/fritura.png", caption: "Pescaíto frito" },
  ];
  const [open, setOpen] = useState(null);

  return (
    <section id="galeria" className="section section--cream">
      <div className="container">
        <Reveal className="section-head">
          <span className="eyebrow">Galería</span>
          <h2 className="h-display">Una mesa, <em>un buen rato</em></h2>
        </Reveal>
        <div className="galeria">
          {items.map((it, i) => (
            <Reveal key={it.src} delay={(i % 4) * 60} className={`galeria__cell galeria__cell--${i}`}>
              <button className="galeria__btn" onClick={() => setOpen(i)}>
                <img src={it.src} alt={it.caption} loading="lazy"/>
                <span className="galeria__cap">{it.caption}</span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>
      {open !== null && (
        <div className="lightbox" onClick={() => setOpen(null)}>
          <button className="lightbox__close" aria-label="Cerrar"><Icon name="close"/></button>
          <img src={items[open].src} alt={items[open].caption}/>
          <span className="lightbox__cap">{items[open].caption}</span>
        </div>
      )}
    </section>
  );
}

/* ============================================================
 *  CONTACTO
 * ============================================================ */
function Contacto({ onReserve }) {
  const horarios = [
    ["Lunes", "Cerrado", true],
    ["Martes", "10:00 – 18:00"],
    ["Miércoles", "10:00 – 18:00"],
    ["Jueves", "10:00 – 18:00"],
    ["Viernes", "10:00 – 21:00"],
    ["Sábado", "10:00 – 21:00"],
    ["Domingo", "10:00 – 18:00"],
  ];
  return (
    <section id="contacto" className="section section--paper">
      <div className="container contacto">
        <Reveal className="contacto__head">
          <span className="eyebrow">Contacto y ubicación</span>
          <h2 className="h-display">Nos encontrarás <em>en la playa.</em></h2>
        </Reveal>

        <div className="contacto__grid">
          <Reveal className="contacto__info">
            <div className="info-block">
              <div className="info-block__ico"><Icon name="pin"/></div>
              <div>
                <h4>Dirección</h4>
                <p>C. Miramar, 1<br/>21100 Punta Umbría, Huelva</p>
                <a className="link-arrow" href="https://maps.google.com/?q=Restaurante+Miramar+Punta+Umbria" target="_blank" rel="noopener">Cómo llegar <Icon name="arrow" size={14}/></a>
              </div>
            </div>
            <div className="info-block">
              <div className="info-block__ico"><Icon name="phone"/></div>
              <div>
                <h4>Teléfono</h4>
                <p><a href="tel:+34959311243">959 31 12 43</a></p>
                <a className="link-arrow" href="tel:+34959311243">Llamar ahora <Icon name="arrow" size={14}/></a>
              </div>
            </div>
            <div className="info-block">
              <div className="info-block__ico"><Icon name="clock"/></div>
              <div>
                <h4>Horarios</h4>
                <ul className="horarios">
                  {horarios.map(([d, h, closed]) => (
                    <li key={d} className={closed ? "is-closed" : ""}>
                      <span>{d}</span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="contacto__cta">
              <button className="btn btn--gold" onClick={onReserve}>Reservar mesa</button>
              <a className="btn btn--outline" href="tel:+34959311243"><Icon name="phone" size={16}/> Llamar</a>
            </div>
          </Reveal>

          <Reveal className="contacto__map" delay={120}>
            <iframe
              title="Mapa Miramar"
              src="https://maps.google.com/maps?q=Restaurante+Miramar+Punta+Umbria&t=&z=15&ie=UTF8&iwloc=&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen=""
            ></iframe>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
 *  FOOTER
 * ============================================================ */
function Footer() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__grid">
        <div>
          <a href="#inicio" className="brand brand--footer">
            <img src="img/logo-white.png" alt="Restaurante Miramar" className="brand__logo"/>
          </a>
          <p className="footer-copy">
            El sabor de Huelva frente al Atlántico.<br/>
            Producto fresco, tradición marinera y vistas al mar.
          </p>
          <div className="socials">
            <a href="#" aria-label="Instagram"><Icon name="ig"/></a>
            <a href="#" aria-label="Facebook"><Icon name="fb"/></a>
            <a href="https://wa.me/34959311243" aria-label="WhatsApp"><Icon name="wa"/></a>
          </div>
        </div>
        <div>
          <h5>Visítanos</h5>
          <p>C. Miramar, 1<br/>21100 Punta Umbría, Huelva</p>
          <p><a href="tel:+34959311243">959 31 12 43</a></p>
        </div>
        <div>
          <h5>Horarios</h5>
          <p>Sáb · Vie · 10:00 – 21:00<br/>Mar – Jue · Dom · 10:00 – 18:00<br/>Lunes · cerrado</p>
        </div>
        <div>
          <h5>Más</h5>
          <ul className="footer-links">
            <li><a href="#carta">Carta</a></li>
            <li><a href="#reservas">Reservas</a></li>
            <li><a href="#galeria">Galería</a></li>
            <li><a href="#contacto">Cómo llegar</a></li>
          </ul>
        </div>
      </div>
      <div className="site-footer__bottom container">
        <span>© {new Date().getFullYear()} Restaurante Miramar Punta Umbría · Todos los derechos reservados.</span>
        <span className="legal-links">
          <a href="#">Aviso legal</a> · <a href="#">Privacidad</a> · <a href="#">Cookies</a>
        </span>
      </div>
    </footer>
  );
}

/* ============================================================
 *  FLOATING ACTIONS
 * ============================================================ */
function FloatingActions({ onReserve }) {
  return (
    <div className="floaters" aria-hidden="false">
      <a href="https://wa.me/34959311243" className="floater floater--wa" aria-label="WhatsApp">
        <Icon name="wa" size={22}/>
      </a>
      <a href="tel:+34959311243" className="floater floater--call" aria-label="Llamar">
        <Icon name="phone" size={20}/>
      </a>
      <button className="floater floater--book" onClick={onReserve}>Reservar</button>
    </div>
  );
}

/* ============================================================
 *  APP
 * ============================================================ */
function App() {
  const formRef = useRef(null);
  const onReserve = () => {
    const el = document.getElementById("reservas");
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - 70;
    window.scrollTo({ top, behavior: "smooth" });
  };
  return (
    <>
      <Header onReserve={onReserve}/>
      <main>
        <Hero onReserve={onReserve}/>
        <Historia/>
        <Especialidades/>
        <Carta/>
        <Experiencia/>
        <Reseñas/>
        <Reservas formRef={formRef}/>
        <Galeria/>
        <Contacto onReserve={onReserve}/>
      </main>
      <Footer/>
      <FloatingActions onReserve={onReserve}/>
    </>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App/>);
