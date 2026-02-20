import { useState, useEffect } from "react";

const style = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=Tajawal:wght@300;400;500;700&display=swap');

  * { margin: 0; padding: 0; box-sizing: border-box; }
  :root {
    --gold: #C9A84C; --gold-light: #E8C97A;
    --dark: #0D0D0D; --dark2: #1A1A1A; --dark3: #252525;
    --white: #F5F0E8; --gray: #888;
  }
  body { background: var(--dark); color: var(--white); font-family: 'Tajawal', sans-serif; overflow-x: hidden; }

  nav {
    position: fixed; top: 0; width: 100%;
    padding: 20px 40px;
    display: flex; justify-content: space-between; align-items: center;
    z-index: 100; background: rgba(13,13,13,0.92);
    backdrop-filter: blur(10px);
    border-bottom: 1px solid rgba(201,168,76,0.15);
  }
  .nav-logo { font-family:'Playfair Display',serif; font-size:1.5rem; color:var(--gold); font-weight:700; }
  .nav-links { display:flex; gap:32px; list-style:none; }
  .nav-links a { color:var(--white); text-decoration:none; font-size:0.9rem; letter-spacing:1px; transition:color 0.3s; }
  .nav-links a:hover { color:var(--gold); }

  .hero {
    min-height:100vh;
    background:linear-gradient(135deg,#0D0D0D 0%,#1a1200 50%,#0D0D0D 100%);
    display:flex; flex-direction:column; align-items:center; justify-content:center;
    position:relative; overflow:hidden;
  }
  .hero::before {
    content:''; position:absolute; width:600px; height:600px;
    background:radial-gradient(circle,rgba(201,168,76,0.12) 0%,transparent 70%);
    top:50%; left:50%; transform:translate(-50%,-50%); pointer-events:none;
  }
  .logo-text {
    font-family:'Playfair Display',serif; font-size:clamp(3rem,10vw,7rem); font-weight:900;
    background:linear-gradient(135deg,var(--gold-light),var(--gold),#a07830);
    -webkit-background-clip:text; -webkit-text-fill-color:transparent; background-clip:text;
    letter-spacing:4px; animation:fadeUp 1s ease forwards; opacity:0;
  }
  .logo-ar { font-family:'Tajawal',sans-serif; font-size:clamp(1rem,3vw,1.5rem); color:var(--gold); letter-spacing:8px; text-transform:uppercase; margin-top:8px; animation:fadeUp 1s ease 0.3s forwards; opacity:0; }
  .divider { width:120px; height:2px; background:linear-gradient(90deg,transparent,var(--gold),transparent); margin:24px auto; animation:fadeUp 1s ease 0.5s forwards; opacity:0; }
  .tagline { font-size:1rem; color:var(--gray); letter-spacing:3px; text-transform:uppercase; animation:fadeUp 1s ease 0.7s forwards; opacity:0; }
  .cta-btn { margin-top:40px; padding:14px 40px; background:transparent; border:1.5px solid var(--gold); color:var(--gold); font-family:'Tajawal',sans-serif; font-size:1rem; letter-spacing:2px; cursor:pointer; transition:all 0.3s ease; animation:fadeUp 1s ease 0.9s forwards; opacity:0; text-decoration:none; display:inline-block; }
  .cta-btn:hover { background:var(--gold); color:var(--dark); transform:translateY(-2px); box-shadow:0 8px 30px rgba(201,168,76,0.3); }

  section { padding:100px 40px; max-width:1100px; margin:0 auto; }
  .section-title { font-family:'Playfair Display',serif; font-size:clamp(2rem,5vw,3rem); color:var(--gold); margin-bottom:16px; }
  .section-sub { color:var(--gray); font-size:1rem; margin-bottom:60px; letter-spacing:1px; }

  .services-grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(260px,1fr)); gap:20px; }
  .service-card { background:linear-gradient(145deg,#1c1c1c,#141414); border:1px solid rgba(201,168,76,0.1); border-radius:16px; padding:36px 28px; transition:all 0.4s cubic-bezier(0.175,0.885,0.32,1.275); position:relative; overflow:hidden; cursor:pointer; }
  .service-card::after { content:''; position:absolute; inset:0; border-radius:16px; background:linear-gradient(135deg,rgba(201,168,76,0.06) 0%,transparent 60%); opacity:0; transition:opacity 0.4s ease; }
  .service-card:hover::after { opacity:1; }
  .service-card:hover { transform:translateY(-8px) scale(1.01); border-color:rgba(201,168,76,0.45); box-shadow:0 20px 60px rgba(201,168,76,0.12),0 8px 20px rgba(0,0,0,0.4); }
  .service-icon-wrap { width:56px; height:56px; border-radius:14px; background:linear-gradient(135deg,rgba(201,168,76,0.2),rgba(201,168,76,0.05)); border:1px solid rgba(201,168,76,0.25); display:flex; align-items:center; justify-content:center; font-size:1.6rem; margin-bottom:22px; transition:transform 0.3s ease; }
  .service-card:hover .service-icon-wrap { transform:scale(1.1) rotate(-4deg); }
  .service-num { position:absolute; top:20px; right:24px; font-family:'Playfair Display',serif; font-size:3rem; font-weight:900; color:rgba(201,168,76,0.07); line-height:1; transition:color 0.3s; }
  .service-card:hover .service-num { color:rgba(201,168,76,0.13); }
  .service-title { font-size:1.1rem; font-weight:700; margin-bottom:10px; color:var(--white); }
  .service-desc { color:var(--gray); font-size:0.92rem; line-height:1.75; }
  .service-arrow { display:inline-block; margin-top:18px; color:var(--gold); font-size:0.85rem; letter-spacing:1px; opacity:0; transform:translateX(-8px); transition:all 0.3s ease; }
  .service-card:hover .service-arrow { opacity:1; transform:translateX(0); }

  /* ═══════ CONTACT ULTRA MODERN ═══════ */
  .contact-outer { background:linear-gradient(180deg,#080808 0%,#0d0c09 100%); padding:100px 40px; }
  .contact-inner { max-width:1100px; margin:0 auto; }

  .contact-wrapper {
    display:grid;
    grid-template-columns:1fr;
    gap:22px;
    align-items:start;
  }

  /* LEFT */
  .c-left { display:flex; flex-direction:column; gap:12px; }

  .c-card {
    display:flex; align-items:center; gap:15px;
    padding:17px 18px; border-radius:18px;
    border:1px solid rgba(255,255,255,0.055);
    background:rgba(255,255,255,0.025);
    backdrop-filter:blur(16px);
    text-decoration:none; position:relative; overflow:hidden;
    transition:all 0.35s cubic-bezier(0.23,1,0.32,1);
  }
  .c-card::before { content:''; position:absolute; inset:0; border-radius:18px; background:linear-gradient(135deg,rgba(201,168,76,0.07),transparent); opacity:0; transition:opacity 0.35s; }
  .c-card:hover::before { opacity:1; }
  .c-card:hover { border-color:rgba(201,168,76,0.35); transform:translateY(-3px); box-shadow:0 18px 45px rgba(0,0,0,0.45),0 0 0 1px rgba(201,168,76,0.1); }

  .c-icon { width:48px; height:48px; border-radius:13px; display:flex; align-items:center; justify-content:center; font-size:1.25rem; flex-shrink:0; z-index:1; }
  .i-em  { background:linear-gradient(135deg,#2d1f5e,#1a1035); border:1px solid rgba(120,80,255,0.3); }
  .i-ph  { background:linear-gradient(135deg,#1f3a2d,#0f2018); border:1px solid rgba(80,200,120,0.3); }
  .i-lo  { background:linear-gradient(135deg,#3a1f1f,#201010); border:1px solid rgba(255,80,80,0.3); }

  .c-text { z-index:1; flex:1; }
  .c-lbl { font-size:0.68rem; color:var(--gray); letter-spacing:2px; text-transform:uppercase; margin-bottom:3px; }
  .c-val { font-size:0.93rem; color:var(--white); font-weight:600; }
  .c-arr { margin-left:auto; color:rgba(201,168,76,0.3); font-size:0.95rem; z-index:1; transition:all 0.3s; }
  .c-card:hover .c-arr { color:var(--gold); transform:translateX(4px); }

  /* ADDRESS special */
  .c-addr { cursor:default; }
  .c-addr:hover { transform:none; box-shadow:none; border-color:rgba(201,168,76,0.15); }

  /* HOURS badge */
  .hours-badge {
    display:flex; align-items:center; gap:10px;
    padding:13px 18px; border-radius:14px;
    background:rgba(201,168,76,0.05);
    border:1px solid rgba(201,168,76,0.12);
  }
  .hours-dot { width:8px; height:8px; border-radius:50%; background:#4eff91; box-shadow:0 0 8px #4eff91; animation:pulse 2s infinite; flex-shrink:0; }
  .hours-text { font-size:0.82rem; color:var(--gray); }
  .hours-text strong { color:var(--gold); font-size:0.85rem; display:block; }

  /* WHATSAPP */
  .wa-btn {
    display:flex; align-items:center; gap:14px;
    padding:18px 20px; border-radius:18px;
    background:linear-gradient(135deg,#128C7E,#075E54);
    text-decoration:none;
    border:1px solid rgba(37,211,102,0.2);
    box-shadow:0 8px 30px rgba(18,140,126,0.2);
    transition:all 0.35s ease; position:relative; overflow:hidden;
  }
  .wa-btn::after { content:''; position:absolute; top:0; left:-100%; width:100%; height:100%; background:linear-gradient(90deg,transparent,rgba(255,255,255,0.08),transparent); transition:left 0.5s ease; }
  .wa-btn:hover::after { left:100%; }
  .wa-btn:hover { transform:translateY(-4px); box-shadow:0 20px 50px rgba(18,140,126,0.38); }
  .wa-ico { width:46px; height:46px; background:rgba(255,255,255,0.15); border-radius:12px; display:flex; align-items:center; justify-content:center; font-size:1.4rem; flex-shrink:0; }
  .wa-info { flex:1; }
  .wa-sub { font-size:0.68rem; color:rgba(255,255,255,0.5); letter-spacing:1.5px; text-transform:uppercase; }
  .wa-main { font-size:0.97rem; font-weight:700; color:#fff; }
  .wa-pulse { width:10px; height:10px; background:#4eff91; border-radius:50%; flex-shrink:0; box-shadow:0 0 0 0 rgba(78,255,145,0.6); animation:pulse 2s infinite; }

  /* RIGHT FORM */
  .c-form-panel {
    background:linear-gradient(150deg,rgba(22,22,20,0.97),rgba(12,12,10,0.99));
    border-radius:24px;
    border:1px solid rgba(201,168,76,0.11);
    padding:40px;
    position:relative; overflow:hidden;
  }
  .c-form-panel::before { content:''; position:absolute; top:-90px; right:-90px; width:300px; height:300px; background:radial-gradient(circle,rgba(201,168,76,0.055) 0%,transparent 70%); pointer-events:none; }
  .c-form-panel::after  { content:''; position:absolute; bottom:-60px; left:-60px; width:200px; height:200px; background:radial-gradient(circle,rgba(80,60,200,0.035) 0%,transparent 70%); pointer-events:none; }

  .f-head { margin-bottom:28px; position:relative; z-index:1; }
  .f-title { font-family:'Playfair Display',serif; font-size:1.45rem; color:var(--white); margin-bottom:5px; }
  .f-sub   { font-size:0.8rem; color:var(--gray); }

  .f-row { display:grid; grid-template-columns:1fr 1fr; gap:12px; margin-bottom:12px; position:relative; z-index:1; }
  .f-grp { display:flex; flex-direction:column; gap:7px; margin-bottom:12px; position:relative; z-index:1; }
  .f-lbl { font-size:0.68rem; color:var(--gray); letter-spacing:1.8px; text-transform:uppercase; }

  .f-inp, .f-area {
    background:rgba(255,255,255,0.035);
    border:1px solid rgba(255,255,255,0.075);
    border-radius:12px; padding:12px 16px;
    color:var(--white); font-family:'Tajawal',sans-serif;
    font-size:0.93rem; outline:none; width:100%;
    transition:all 0.3s ease;
  }
  .f-inp::placeholder, .f-area::placeholder { color:rgba(255,255,255,0.17); }
  .f-inp:focus, .f-area:focus {
    border-color:rgba(201,168,76,0.5);
    background:rgba(201,168,76,0.03);
    box-shadow:0 0 0 3px rgba(201,168,76,0.07);
  }
  .f-area { resize:none; height:100px; }

  .f-btn {
    width:100%; padding:15px;
    background:linear-gradient(135deg,var(--gold),#a07830);
    color:#0a0a0a; border:none; border-radius:12px;
    font-family:'Tajawal',sans-serif; font-size:1rem; font-weight:700;
    letter-spacing:1px; cursor:pointer;
    transition:all 0.3s ease; position:relative; overflow:hidden; z-index:1;
  }
  .f-btn::after { content:''; position:absolute; top:0; left:-100%; width:100%; height:100%; background:linear-gradient(90deg,transparent,rgba(255,255,255,0.18),transparent); transition:left 0.4s; }
  .f-btn:hover::after { left:100%; }
  .f-btn:hover { transform:translateY(-2px); box-shadow:0 10px 30px rgba(201,168,76,0.32); }
  .f-btn.ok { background:linear-gradient(135deg,#25D366,#1aad52); color:#fff; }

  .f-ok { text-align:center; color:#4eff91; font-size:0.82rem; margin-top:10px; opacity:0; transition:opacity 0.4s; }
  .f-ok.show { opacity:1; }

  footer { text-align:center; padding:40px; border-top:1px solid rgba(201,168,76,0.15); color:var(--gray); font-size:0.85rem; }
  .gold { color:var(--gold); }

  @media(max-width:768px) {
    .contact-wrapper { grid-template-columns:1fr; }
    .f-row { grid-template-columns:1fr; }
    .nav-links { display:none; }
    section { padding:80px 24px; }
    .contact-outer { padding:80px 24px; }
  }

  @keyframes fadeUp { from{opacity:0;transform:translateY(30px)} to{opacity:1;transform:translateY(0)} }
  @keyframes pulse  { 0%{box-shadow:0 0 0 0 rgba(78,255,145,0.6)} 70%{box-shadow:0 0 0 10px rgba(78,255,145,0)} 100%{box-shadow:0 0 0 0 rgba(78,255,145,0)} }
`;

const services = [
  { icon: "🏢", title: "Services Professionnels", desc: "Nous offrons des solutions complètes pour les entreprises et particuliers à Nouakchott." },
  { icon: "📦", title: "Fournitures & Équipements", desc: "Approvisionnement en fournitures de qualité pour tous vos besoins professionnels." },
  { icon: "🤝", title: "Partenariats", desc: "Nous construisons des relations durables basées sur la confiance et la qualité de service." },
  { icon: "⭐", title: "Qualité Garantie", desc: "Chaque produit et service est soumis à des standards de qualité élevés." },
];

export default function ElhedefWebsite() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);


  return (
    <>
      <style>{style}</style>

      <nav style={{ boxShadow: scrolled ? "0 4px 30px rgba(0,0,0,0.5)" : "none" }}>
        <div className="nav-logo">Elhedef</div>
        <ul className="nav-links">
          <li><a href="#accueil">Accueil</a></li>
          <li><a href="#services">Services</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>

      {/* HERO */}
      <div className="hero" id="accueil">
        <div className="logo-text">ELHEDEF</div>
        <div className="logo-ar">الهدف</div>
        <div className="divider" />
        <div className="tagline">Votre partenaire de confiance à Nouakchott</div>
        <a className="cta-btn" href="#contact">Nous Contacter</a>
      </div>

      {/* SERVICES */}
      <section id="services">
        <div className="section-title">Nos Services</div>
        <div className="section-sub">Ce que nous offrons à nos clients</div>
        <div className="services-grid">
          {services.map((s, i) => (
            <div className="service-card" key={i}>
              <div className="service-num">0{i + 1}</div>
              <div className="service-icon-wrap">{s.icon}</div>
              <div className="service-title">{s.title}</div>
              <div className="service-desc">{s.desc}</div>
              <div className="service-arrow">Découvrir →</div>
            </div>
          ))}
        </div>
      </section>

      {/* ═══ CONTACT ═══ */}
      <div className="contact-outer" id="contact">
        <div className="contact-inner">
          <div className="section-title">Contactez-Nous</div>
          <div className="section-sub" style={{ marginBottom: 36 }}>
            Disponibles 7j/7 — Réponse rapide garantie
          </div>

          <div className="contact-wrapper">

            {/* LEFT */}
            <div className="c-left">

              <a className="c-card" href="mailto:elhedef123@gmail.com">
                <div className="c-icon i-em">📧</div>
                <div className="c-text">
                  <div className="c-lbl">Email</div>
                  <div className="c-val">elhedef123@gmail.com</div>
                </div>
                <div className="c-arr">→</div>
              </a>

              <a className="c-card" href="tel:36400042">
                <div className="c-icon i-ph">📞</div>
                <div className="c-text">
                  <div className="c-lbl">Téléphone</div>
                  <div className="c-val">36 40 00 42</div>
                </div>
                <div className="c-arr">→</div>
              </a>

              <div className="c-card c-addr">
                <div className="c-icon i-lo">📍</div>
                <div className="c-text">
                  <div className="c-lbl">Adresse</div>
                  <div className="c-val">Carrefour Cité Smar, Nouakchott</div>
                </div>
              </div>

              <div className="hours-badge">
                <div className="hours-dot" />
                <div className="hours-text">
                  <strong>Ouvert maintenant</strong>
                  Samedi — Jeudi &nbsp;·&nbsp; 8h00 à 18h00
                </div>
              </div>

              <a className="wa-btn" href="https://wa.me/22236400042" target="_blank" rel="noopener noreferrer">
                <div className="wa-ico">💬</div>
                <div className="wa-info">
                  <div className="wa-sub">Réponse immédiate</div>
                  <div className="wa-main">Contacter sur WhatsApp</div>
                </div>
                <div className="wa-pulse" />
              </a>

            </div>


          </div>
        </div>
      </div>

      <footer>
        <div style={{ marginBottom: 8 }}>
          <span className="gold" style={{ fontFamily: "Playfair Display, serif", fontSize: "1.2rem" }}>ELHEDEF</span>
        </div>
        © 2025 Elhedef — Nouakchott, Mauritanie. Tous droits réservés.
      </footer>
    </>
  );
}