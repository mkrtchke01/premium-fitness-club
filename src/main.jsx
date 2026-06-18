import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowDown, ArrowRight, Check, ChevronDown, Clock3, Dumbbell,
  Instagram, MapPin, Menu, MoveUpRight, Phone, Play, Quote, ShieldCheck,
  Sparkles, Target, Users, Waves, X
} from 'lucide-react';
import './styles.css';

const benefits = [
  { icon: Target, number: '01', title: 'Personal Training', text: 'One-to-one coaching built around your body, goals, and schedule.' },
  { icon: Dumbbell, number: '02', title: 'Modern Equipment', text: 'Performance-grade strength and cardio equipment, always maintained.' },
  { icon: Waves, number: '03', title: 'Recovery Zone', text: 'Sauna, compression, mobility, and dedicated space to reset.' },
  { icon: Users, number: '04', title: 'Group Classes', text: 'Small-format sessions with the energy to make you push further.' },
  { icon: Sparkles, number: '05', title: 'Nutrition Support', text: 'Practical guidance that turns your training into lasting results.' },
];

const programs = [
  { num: '01', title: 'Strength Training', tag: 'BUILD', image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=1200&q=85' },
  { num: '02', title: 'Functional Training', tag: 'MOVE', image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1200&q=85' },
  { num: '03', title: 'Boxing', tag: 'FIGHT', image: 'https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?auto=format&fit=crop&w=1200&q=85' },
  { num: '04', title: 'Yoga', tag: 'FLOW', image: 'https://images.unsplash.com/photo-1599447421416-3414500d18a5?auto=format&fit=crop&w=1200&q=85' },
  { num: '05', title: 'Pilates', tag: 'CONTROL', image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=1200&q=85' },
  { num: '06', title: 'HIIT', tag: 'BURN', image: 'https://images.unsplash.com/photo-1599058917212-d750089bc07e?auto=format&fit=crop&w=1200&q=85' },
];

const trainers = [
  { name: 'Marcus Reid', role: 'Strength & Conditioning', exp: '12 years experience', image: 'https://images.unsplash.com/photo-1567013127542-490d757e51fc?auto=format&fit=crop&w=900&q=85' },
  { name: 'Elena Voss', role: 'Performance & Mobility', exp: '9 years experience', image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=900&q=85' },
  { name: 'Kai Bennett', role: 'Boxing & HIIT', exp: '10 years experience', image: 'https://images.unsplash.com/photo-1584863231364-2edc166de576?auto=format&fit=crop&w=900&q=85' },
];

const plans = [
  { name: 'Basic', monthly: 89, desc: 'For consistent, independent training.', features: ['Full gym access', 'Locker room access', '2 group classes / month', 'Fitness assessment'] },
  { name: 'Pro', monthly: 149, desc: 'Our complete performance membership.', featured: true, features: ['Everything in Basic', 'Unlimited group classes', '1 PT session / month', 'Recovery zone access', 'Nutrition consultation'] },
  { name: 'Elite', monthly: 249, desc: 'White-glove coaching and recovery.', features: ['Everything in Pro', '4 PT sessions / month', 'Priority class booking', 'Monthly body composition', 'Guest privileges'] },
];

const faqs = [
  ['Can I try CoreLab before joining?', 'Yes. Your complimentary trial includes a club tour, movement assessment, and a full training session tailored to your current level.'],
  ['Do I need previous gym experience?', 'Not at all. Every new member receives an onboarding assessment and a clear training plan, whether you are starting fresh or training at an advanced level.'],
  ['Are classes included in membership?', 'Basic includes two classes monthly. Pro and Elite members have unlimited access, with priority booking included on Elite.'],
  ['Can I pause or change my membership?', 'Yes. Memberships can be upgraded at any time and paused for travel, health, or other qualifying circumstances.'],
  ['What should I bring for my first session?', 'Training clothes, clean indoor shoes, and your water bottle. Towels, filtered water, and premium toiletries are provided.'],
];

function Logo() {
  return <a href="#top" className="logo" aria-label="CoreLab home"><span>CORE</span><b>LAB</b><i>●</i></a>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [annual, setAnnual] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  const scrollTo = (id) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  return (
    <main id="top">
      <nav className="nav shell">
        <Logo />
        <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
          <a href="#about" onClick={() => setMenuOpen(false)}>The Club</a>
          <a href="#programs" onClick={() => setMenuOpen(false)}>Training</a>
          <a href="#coaches" onClick={() => setMenuOpen(false)}>Coaches</a>
          <a href="#membership" onClick={() => setMenuOpen(false)}>Membership</a>
          <button className="nav-cta" onClick={() => scrollTo('#contact')}>Book a tour <ArrowRight size={16}/></button>
        </div>
        <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">
          {menuOpen ? <X /> : <Menu />}
        </button>
      </nav>

      <header className="hero">
        <div className="hero-image" />
        <div className="hero-overlay" />
        <div className="hero-content shell">
          <div className="eyebrow"><span /> More than a gym. A standard.</div>
          <h1>Train smarter.<br/>Move stronger.<br/><em>Live better.</em></h1>
          <p>Elite equipment, expert coaches, and intelligent programming—built for people who expect more from every session.</p>
          <div className="hero-actions">
            <button className="button primary" onClick={() => scrollTo('#contact')}>Start your free trial <ArrowRight size={18}/></button>
            <button className="button ghost" onClick={() => scrollTo('#membership')}>Explore memberships</button>
          </div>
        </div>
        <div className="hero-foot shell">
          <div><strong>4.9</strong><span>Member rating</span></div>
          <div><strong>2,400+</strong><span>Members stronger</span></div>
          <div><strong>06–23</strong><span>Open every day</span></div>
          <a href="#benefits"><span>Discover CoreLab</span><ArrowDown size={18}/></a>
        </div>
      </header>

      <section className="benefits section shell" id="benefits">
        <div className="section-heading">
          <div><span className="kicker">Built around you</span><h2>Every detail.<br/><em>Dialed in.</em></h2></div>
          <p>Everything you need to train, recover, and progress—under one roof and held to one uncompromising standard.</p>
        </div>
        <div className="benefit-grid">
          {benefits.map(({icon: Icon, number, title, text}) => (
            <article className="benefit-card" key={title}>
              <div className="benefit-top"><Icon size={24}/><span>{number}</span></div>
              <h3>{title}</h3><p>{text}</p><MoveUpRight size={19} className="card-arrow"/>
            </article>
          ))}
        </div>
      </section>

      <section className="about section" id="about">
        <div className="about-visual">
          <div className="about-image" />
          <div className="experience-badge"><strong>10</strong><span>Years of<br/>excellence</span></div>
          <button className="play-button" aria-label="Play club film"><Play fill="currentColor" size={18}/></button>
        </div>
        <div className="about-copy">
          <span className="kicker">The CoreLab standard</span>
          <h2>Not just fitter.<br/><em>Better equipped for life.</em></h2>
          <p className="lead">CoreLab is a private training club designed for meaningful progress—not crowded floors, quick fixes, or empty promises.</p>
          <p>We bring exceptional coaching, considered spaces, and a community of driven people together in one seamless experience. You bring the ambition. We make every rep count.</p>
          <div className="about-stats">
            <div><strong>36</strong><span>Expert coaches</span></div>
            <div><strong>58</strong><span>Weekly classes</span></div>
            <div><strong>94%</strong><span>Member retention</span></div>
          </div>
          <button className="text-link" onClick={() => scrollTo('#contact')}>Experience the club <ArrowRight size={18}/></button>
        </div>
      </section>

      <section className="programs section shell" id="programs">
        <div className="section-heading">
          <div><span className="kicker">Ways to train</span><h2>Find your edge.<br/><em>Then move it.</em></h2></div>
          <p>Six disciplines. One integrated approach. Build the strength, skill, and resilience that transfers beyond the gym.</p>
        </div>
        <div className="program-grid">
          {programs.map((program) => (
            <article className="program-card" key={program.title} style={{backgroundImage: `url(${program.image})`}}>
              <div className="program-shade" />
              <span className="program-num">{program.num}</span>
              <span className="program-tag">{program.tag}</span>
              <div><h3>{program.title}</h3><ArrowRight size={20}/></div>
            </article>
          ))}
        </div>
      </section>

      <section className="coaches section" id="coaches">
        <div className="shell">
          <div className="section-heading">
            <div><span className="kicker">Coaching team</span><h2>Expert eyes.<br/><em>Real accountability.</em></h2></div>
            <p>Our coaches combine deep expertise with the ability to understand what makes you move—and what keeps you moving.</p>
          </div>
          <div className="trainer-grid">
            {trainers.map((trainer, index) => (
              <article className="trainer-card" key={trainer.name}>
                <img src={trainer.image} alt={`${trainer.name}, ${trainer.role}`} />
                <div className="trainer-index">0{index + 1}</div>
                <div className="trainer-info">
                  <span>{trainer.exp}</span><h3>{trainer.name}</h3><p>{trainer.role}</p>
                  <a href="#contact" aria-label={`Train with ${trainer.name}`}><MoveUpRight size={19}/></a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="membership section shell" id="membership">
        <div className="membership-head">
          <div><span className="kicker">Membership</span><h2>Invest in your<br/><em>strongest self.</em></h2></div>
          <div className="price-toggle">
            <button className={!annual ? 'active' : ''} onClick={() => setAnnual(false)}>Monthly</button>
            <button className={annual ? 'active' : ''} onClick={() => setAnnual(true)}>Annually <span>Save 15%</span></button>
          </div>
        </div>
        <div className="pricing-grid">
          {plans.map((plan) => {
            const price = annual ? Math.round(plan.monthly * .85) : plan.monthly;
            return (
              <article className={`price-card ${plan.featured ? 'featured' : ''}`} key={plan.name}>
                {plan.featured && <div className="popular">Most popular</div>}
                <span className="plan-name">{plan.name}</span>
                <p>{plan.desc}</p>
                <div className="price"><sup>$</sup><strong>{price}</strong><span>/ month</span></div>
                <small>{annual ? 'Billed annually' : 'Billed monthly'} · No joining fee</small>
                <button className={`button ${plan.featured ? 'primary' : 'outline'}`} onClick={() => scrollTo('#contact')}>Choose {plan.name} <ArrowRight size={17}/></button>
                <ul>{plan.features.map((feature) => <li key={feature}><Check size={16}/>{feature}</li>)}</ul>
              </article>
            );
          })}
        </div>
        <p className="pricing-note"><ShieldCheck size={16}/> All memberships include a 7-day cooling-off period and complimentary onboarding.</p>
      </section>

      <section className="gallery section">
        <div className="gallery-title shell">
          <div><span className="kicker">Inside CoreLab</span><h2>Designed to make<br/><em>you want to train.</em></h2></div>
          <a href="https://instagram.com" target="_blank" rel="noreferrer"><Instagram size={18}/> @corelabfitness</a>
        </div>
        <div className="gallery-grid">
          <div className="gallery-image g1"><span>Strength floor</span></div>
          <div className="gallery-image g2"><span>Performance lab</span></div>
          <div className="gallery-image g3"><span>Recovery lounge</span></div>
          <div className="gallery-image g4"><span>Studio one</span></div>
        </div>
      </section>

      <section className="testimonials section shell">
        <span className="kicker">Member stories</span>
        <div className="quote-layout">
          <Quote className="quote-mark" size={54}/>
          <div>
            <blockquote>“CoreLab changed the way I think about training. I’m not just stronger—I have more energy, fewer aches, and a plan I actually look forward to.”</blockquote>
            <div className="quote-author">
              <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80" alt="CoreLab member Olivia Chen"/>
              <div><strong>Olivia Chen</strong><span>Pro member · 18 months</span></div>
            </div>
          </div>
          <div className="rating"><strong>4.9<span>/5</span></strong><div>★★★★★</div><p>Based on 380+ verified member reviews</p></div>
        </div>
      </section>

      <section className="faq section shell" id="faq">
        <div className="faq-intro">
          <span className="kicker">Good to know</span><h2>Questions,<br/><em>answered.</em></h2>
          <p>Still curious? Our membership team is here to help.</p>
          <a href="tel:+12125550184"><Phone size={17}/> +1 212 555 0184</a>
        </div>
        <div className="faq-list">
          {faqs.map(([question, answer], index) => (
            <article className={`faq-item ${openFaq === index ? 'open' : ''}`} key={question}>
              <button onClick={() => setOpenFaq(openFaq === index ? -1 : index)}>
                <span>0{index + 1}</span><strong>{question}</strong><ChevronDown size={20}/>
              </button>
              <div className="faq-answer"><p>{answer}</p></div>
            </article>
          ))}
        </div>
      </section>

      <section className="contact section" id="contact">
        <div className="contact-image" />
        <div className="contact-panel">
          <span className="kicker">Your first move</span>
          <h2>Come feel the<br/><em>difference.</em></h2>
          <p>Book a complimentary visit and see what focused training in the right environment can do.</p>
          {submitted ? (
            <div className="success-message"><Check size={24}/><div><strong>You're on the list.</strong><span>Our membership team will call you within one business day.</span></div></div>
          ) : (
            <form onSubmit={(e) => {e.preventDefault(); setSubmitted(true);}}>
              <label><span>Your name</span><input required placeholder="Alex Morgan" /></label>
              <label><span>Phone number</span><input required type="tel" placeholder="+1 212 000 0000" /></label>
              <label><span>Email address</span><input required type="email" placeholder="alex@email.com" /></label>
              <button className="button primary">Claim your free trial <ArrowRight size={18}/></button>
              <small>By submitting, you agree to be contacted about your trial.</small>
            </form>
          )}
        </div>
        <div className="contact-details">
          <div><MapPin size={19}/><span><strong>CoreLab SoHo</strong>88 Mercer Street, New York, NY 10012</span></div>
          <div><Clock3 size={19}/><span><strong>Opening hours</strong>Mon–Fri 06:00–23:00 · Sat–Sun 07:00–21:00</span></div>
          <div><Phone size={19}/><span><strong>Talk to us</strong>+1 212 555 0184 · hello@corelab.fit</span></div>
        </div>
      </section>

      <footer className="footer shell">
        <div className="footer-brand"><Logo/><p>Train with purpose.<br/>Live without limits.</p></div>
        <div><span>Explore</span><a href="#about">The club</a><a href="#programs">Training</a><a href="#coaches">Coaches</a></div>
        <div><span>Membership</span><a href="#membership">Plans</a><a href="#contact">Free trial</a><a href="#faq">FAQ</a></div>
        <div><span>Follow</span><a href="https://instagram.com">Instagram</a><a href="https://youtube.com">YouTube</a><a href="https://tiktok.com">TikTok</a></div>
        <div className="footer-bottom"><span>© 2026 CoreLab Fitness</span><span>Privacy · Terms</span><span>New York · Est. 2016</span></div>
      </footer>
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);
