import React from "react";
import { useMemo, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Check,
  ChevronDown,
  Code2,
  Compass,
  GraduationCap,
  Heart,
  Menu,
  PenTool,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
  Video,
  X,
  Megaphone,
  BriefcaseBusiness,
} from "lucide-react";
import { categories, services } from "./data/services.js";

const categoryIcons = {
  "Graphics & Design": PenTool,
  "Programming & Tech": Code2,
  "Digital Marketing": Megaphone,
  "Writing & Translation": BriefcaseBusiness,
  "Video & Animation": Video,
  "AI Services": Sparkles,
};

function Logo() {
  return (
    <a className="brand" href="#home" aria-label="SkillBridge home">
      <span className="brand-mark">S</span>
      <span>skillbridge<span className="brand-dot">.</span></span>
    </a>
  );
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <div className="header-inner">
        <Logo />
        <nav className={`main-nav ${menuOpen ? "is-open" : ""}`} aria-label="Main navigation">
          <a href="#explore" onClick={closeMenu}>Explore</a>
          <a href="#categories" onClick={closeMenu}>Categories</a>
          <a href="#how-it-works" onClick={closeMenu}>How it works</a>
          <a href="#become-a-seller" onClick={closeMenu}>Become a seller</a>
          <div className="mobile-nav-actions">
            <a className="button button-quiet" href="#login" onClick={closeMenu}>Log in</a>
            <a className="button button-dark" href="#join" onClick={closeMenu}>Join SkillBridge</a>
          </div>
        </nav>
        <div className="header-actions">
          <a className="login-link" href="#login">Log in</a>
          <a className="button button-dark header-join" href="#join">Join SkillBridge</a>
        </div>
        <button
          className="icon-button menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
    </header>
  );
}

function Hero({ onSearch }) {
  const [query, setQuery] = useState("");

  function submitSearch(event) {
    event.preventDefault();
    onSearch(query);
    document.getElementById("explore")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <section className="hero" id="home">
      <div className="hero-grid">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-dot" /> THE WORK YOU NEED. THE TALENT YOU WANT.</div>
          <h1>Great work starts with <span>the right connection.</span></h1>
          <p className="hero-description">
            Meet independent talent, bring your ideas to life, and build what’s next — all in one place.
          </p>
          <form className="hero-search" onSubmit={submitSearch}>
            <Search size={21} aria-hidden="true" />
            <input
              aria-label="Search freelance services"
              placeholder="Try “build my website”"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
            <button className="search-submit" type="submit">Search <ArrowRight size={17} /></button>
          </form>
          <div className="popular-searches">
            <span>Popular:</span>
            {["Website design", "Logo design", "AI chatbot"].map((term) => (
              <button key={term} type="button" onClick={() => { setQuery(term); onSearch(term); document.getElementById("explore")?.scrollIntoView({ behavior: "smooth" }); }}>
                {term}
              </button>
            ))}
          </div>
          <div className="hero-proof">
            <div className="proof-avatars" aria-hidden="true">
              <span>J</span><span>M</span><span>A</span><span>R</span>
            </div>
            <div><strong>Made for people who make things happen.</strong><small>Find your next great collaboration.</small></div>
          </div>
        </div>
        <div className="hero-art" aria-label="Creative professionals collaborating">
          <div className="hero-image-main">
            <img
              src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1100&q=90"
              alt="Creative team collaborating around a table"
            />
          </div>
          <div className="floating-card floating-card-top">
            <span className="floating-icon purple"><Sparkles size={17} /></span>
            <span><strong>Ideas to impact</strong><small>Make it happen</small></span>
          </div>
          <div className="floating-card floating-card-bottom">
            <span className="floating-icon green"><Check size={18} /></span>
            <span><strong>Great match!</strong><small>Your next project starts here</small></span>
          </div>
          <div className="hero-orbit orbit-one" />
          <div className="hero-orbit orbit-two" />
        </div>
      </div>
      <div className="trust-strip">
        <span>ONE PLATFORM. ENDLESS POSSIBILITIES.</span>
        <div className="trust-items"><span><ShieldCheck size={16} /> Built around trust</span><span><Compass size={16} /> Talent without borders</span><span><GraduationCap size={17} /> Room to grow</span></div>
      </div>
    </section>
  );
}

function CategorySection({ selectedCategory, onSelect }) {
  const visibleCategories = categories.filter((category) => category !== "All services");

  return (
    <section className="section category-section" id="categories">
      <div className="section-heading">
        <div><span className="section-kicker">FIND YOUR THING</span><h2>Explore what’s possible</h2></div>
        <p>Whatever you’re working on, there’s someone who can help you make it happen.</p>
      </div>
      <div className="category-grid">
        {visibleCategories.map((category) => {
          const Icon = categoryIcons[category] || Sparkles;
          return (
            <button
              className={`category-card ${selectedCategory === category ? "selected" : ""}`}
              type="button"
              key={category}
              onClick={() => { onSelect(selectedCategory === category ? "All services" : category); document.getElementById("explore")?.scrollIntoView({ behavior: "smooth" }); }}
            >
              <span className="category-icon"><Icon size={22} strokeWidth={1.8} /></span>
              <span className="category-name">{category}</span>
              <ArrowUpRight className="category-arrow" size={17} />
            </button>
          );
        })}
      </div>
    </section>
  );
}

function ServiceCard({ service }) {
  const [saved, setSaved] = useState(false);

  return (
    <article className="service-card">
      <div className="service-image-wrap">
        <img className="service-image" src={service.image} alt="" loading="lazy" />
        <button
          className={`save-button ${saved ? "saved" : ""}`}
          type="button"
          aria-label={saved ? "Remove from saved services" : "Save service"}
          aria-pressed={saved}
          onClick={() => setSaved((value) => !value)}
        >
          <Heart size={18} fill={saved ? "currentColor" : "none"} />
        </button>
        <span className="service-category-tag">{service.category}</span>
      </div>
      <div className="service-content">
        <div className="seller-row">
          <span className={`seller-avatar ${service.avatarColor}`}>{service.initials}</span>
          <span className="seller-name">{service.seller}</span>
          <BadgeCheck className="seller-check" size={15} />
          <span className="seller-level">{service.level}</span>
        </div>
        <a href="#join" className="service-title">{service.title}</a>
        <div className="service-rating"><Star size={15} fill="currentColor" /><strong>{service.rating.toFixed(1)}</strong><span>({service.reviews})</span></div>
        <div className="service-footer"><span>STARTING AT</span><strong>${service.price}</strong></div>
      </div>
    </article>
  );
}

function ExploreSection({ selectedCategory, onSelectCategory, searchTerm, onClearSearch }) {
  const filteredServices = useMemo(() => {
    const normalizedQuery = searchTerm.trim().toLowerCase();
    return services.filter((service) => {
      const matchesCategory = selectedCategory === "All services" || service.category === selectedCategory;
      const searchableText = `${service.title} ${service.category} ${service.seller}`.toLowerCase();
      return matchesCategory && (!normalizedQuery || searchableText.includes(normalizedQuery));
    });
  }, [selectedCategory, searchTerm]);

  return (
    <section className="section explore-section" id="explore">
      <div className="section-heading explore-heading">
        <div><span className="section-kicker">GOOD PEOPLE. GREAT WORK.</span><h2>Ideas worth exploring</h2></div>
        <a className="text-link" href="#categories">Explore all services <ArrowRight size={17} /></a>
      </div>
      <div className="filter-row">
        <div className="filter-pills" aria-label="Filter services by category">
          {categories.map((category) => (
            <button
              key={category}
              className={`filter-pill ${selectedCategory === category ? "active" : ""}`}
              type="button"
              onClick={() => onSelectCategory(category)}
            >{category}</button>
          ))}
        </div>
      </div>
      {searchTerm && (
        <div className="results-note">
          <span>Results for <strong>“{searchTerm}”</strong></span>
          <button type="button" onClick={onClearSearch}>Clear search <X size={14} /></button>
        </div>
      )}
      {filteredServices.length ? (
        <div className="service-grid">
          {filteredServices.map((service) => <ServiceCard key={service.id} service={service} />)}
        </div>
      ) : (
        <div className="empty-state">
          <span className="empty-icon"><Search size={24} /></span>
          <h3>No services found just yet</h3>
          <p>Try a different search or choose another category.</p>
          <button className="button button-outline" type="button" onClick={() => { onSelectCategory("All services"); onClearSearch(); }}>Show all services</button>
        </div>
      )}
    </section>
  );
}

function HowItWorks() {
  const steps = [
    { number: "01", title: "Share what you need", text: "Explore services or tell the community about the work you want to get done.", icon: Search },
    { number: "02", title: "Find your people", text: "Compare talent, portfolios, reviews, and offers to find the right fit.", icon: Compass },
    { number: "03", title: "Make great things", text: "Collaborate, share progress, and bring your project across the finish line.", icon: Sparkles },
  ];

  return (
    <section className="how-section" id="how-it-works">
      <div className="section how-inner">
        <div className="section-heading">
          <div><span className="section-kicker light-kicker">SIMPLE BY DESIGN</span><h2>From first idea to <span>finished work.</span></h2></div>
          <p>Good work happens when the process feels easy. We make every step clearer.</p>
        </div>
        <div className="steps-grid">
          {steps.map(({ number, title, text, icon: Icon }) => (
            <div className="step-card" key={number}>
              <div className="step-top"><span>{number}</span><Icon size={23} /></div>
              <h3>{title}</h3><p>{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function JoinSection() {
  return (
    <section className="join-section" id="become-a-seller">
      <div className="join-card">
        <div className="join-copy">
          <span className="section-kicker">YOUR NEXT CHAPTER STARTS HERE</span>
          <h2>Bring your skills.<br /><span>Build your future.</span></h2>
          <p>Whether you’re an experienced freelancer or a student ready to grow, there’s a place for you here.</p>
          <div className="join-actions">
            <a href="#join" className="button button-dark">Join as a freelancer <ArrowRight size={17} /></a>
            <a href="#join" className="button button-light">Explore opportunities</a>
          </div>
        </div>
        <div className="join-visual">
          <div className="join-visual-circle"><GraduationCap size={58} strokeWidth={1.3} /></div>
          <div className="join-note"><Sparkles size={17} /> Skills create possibilities</div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand-col">
          <Logo />
          <p>A place for people with ideas, skills, and the drive to make something great.</p>
        </div>
        <div className="footer-col"><h4>Discover</h4><a href="#explore">Explore services</a><a href="#categories">Categories</a><a href="#how-it-works">How it works</a></div>
        <div className="footer-col"><h4>Community</h4><a href="#become-a-seller">Become a freelancer</a><a href="#join">Student opportunities</a><a href="#join">Community guidelines</a></div>
        <div className="footer-col"><h4>SkillBridge</h4><a href="#join">About us</a><a href="#join">Help & support</a><a href="#join">Contact</a></div>
      </div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} SkillBridge. All rights reserved.</span><span>Made for people who make things happen.</span></div>
    </footer>
  );
}

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState("All services");
  const [searchTerm, setSearchTerm] = useState("");

  function handleSearch(query) {
    setSearchTerm(query);
    setSelectedCategory("All services");
  }

  return (
    <>
      <Header />
      <main>
        <Hero onSearch={handleSearch} />
        <CategorySection selectedCategory={selectedCategory} onSelect={setSelectedCategory} />
        <ExploreSection
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          searchTerm={searchTerm}
          onClearSearch={() => setSearchTerm("")}
        />
        <HowItWorks />
        <JoinSection />
      </main>
      <Footer />
    </>
  );
}
