import { useState } from 'react'
import './App.css'

const copy = {
  ru: {
    nav: ['Главная', 'Новости', 'Погода', 'Технологии', 'Спорт'],
    search: 'Поиск',
    breaking: 'СРОЧНО',
    breakingText: 'Соглашение по климату вступает в новую фазу',
    temperature: 'Москвы',
    degree: '12°',
    condition: 'Облачно',
    more: 'Подробнее',
    topNews: 'Главные новости',
    latest: 'Свежие новости',
    allNews: 'Все новости',
    read: 'Читать',
    topics: 'Темы дня',
    live: 'LIVE',
    market: 'Рынки',
    currency: 'Валюты',
    footer: 'Новости, которые важно знать',
  },
  en: {
    nav: ['Home', 'News', 'Weather', 'Technology', 'Sports'],
    search: 'Search',
    breaking: 'BREAKING',
    breakingText: 'New climate agreement enters a decisive phase',
    temperature: 'Moscow',
    degree: '12°',
    condition: 'Cloudy',
    more: 'Details',
    topNews: 'Top news',
    latest: 'Latest news',
    allNews: 'All news',
    read: 'Read',
    topics: 'Today\'s topics',
    live: 'LIVE',
    market: 'Markets',
    currency: 'Currencies',
    footer: 'The news that matters',
  },
}

const news = {
  ru: [
    { title: 'Новый космический телескоп прислал первые снимки далёких галактик', category: 'Наука', time: '12 мин назад', image: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=1200&q=85' },
    { title: 'Город запускает крупнейшую сеть зелёного общественного транспорта', category: 'Город', time: '28 мин назад', image: 'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=800&q=85' },
    { title: 'Сезон выставок открывается проектом о цифровом искусстве', category: 'Культура', time: '41 мин назад', image: 'https://images.unsplash.com/photo-1547891654-e66ed7ebb968?auto=format&fit=crop&w=800&q=85' },
  ],
  en: [
    { title: 'New space telescope sends first images of distant galaxies', category: 'Science', time: '12 min ago', image: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=1200&q=85' },
    { title: 'City launches its largest network of green public transport', category: 'City', time: '28 min ago', image: 'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=800&q=85' },
    { title: 'Exhibition season opens with a show dedicated to digital art', category: 'Culture', time: '41 min ago', image: 'https://images.unsplash.com/photo-1547891654-e66ed7ebb968?auto=format&fit=crop&w=800&q=85' },
  ],
}

function Icon({ name, size = 20 }) {
  const paths = {
    search: <><circle cx="11" cy="11" r="6"/><path d="M16 16l5 5"/></>,
    sun: <><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M19 5l-1.5 1.5M6.5 17.5L5 19"/></>,
    arrow: <><path d="M5 12h14M14 7l5 5-5 5"/></>,
    menu: <><path d="M4 7h16M4 12h16M4 17h16"/></>,
  }
  return <svg className="icon" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>
}

function App() {
  const [lang, setLang] = useState('ru')
  const [menuOpen, setMenuOpen] = useState(false)
  const t = copy[lang]
  const articles = news[lang]

  return (
    <div className="app">
      <header className="header">
        <div className="header-inner">
          <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu"><Icon name="menu" /></button>
          <a className="brand" href="#" aria-label="Nova News"><span>N</span>OVA</a>
          <nav className={menuOpen ? 'nav open' : 'nav'}>
            {t.nav.map((item, index) => <a className={index === 0 ? 'active' : ''} href="#" key={item}>{item}</a>)}
          </nav>
          <div className="header-actions">
            <button className="language" onClick={() => setLang(lang === 'ru' ? 'en' : 'ru')}><b>{lang === 'ru' ? 'RU' : 'EN'}</b><span>{lang === 'ru' ? 'EN' : 'RU'}</span></button>
            <button className="search" aria-label={t.search}><Icon name="search" /></button>
          </div>
        </div>
      </header>

      <main>
        <div className="breaking">
          <div className="breaking-inner"><span>{t.breaking}</span><p>{t.breakingText}</p><time>14:32</time></div>
        </div>

        <section className="hero-section">
          <article className="lead-story">
            <img src={articles[0].image} alt="" />
            <div className="lead-overlay">
              <span className="category">{articles[0].category}</span>
              <h1>{articles[0].title}</h1>
              <div className="story-meta"><span>{articles[0].time}</span><span className="live-dot">{t.live}</span></div>
            </div>
          </article>

          <aside className="weather-card">
            <div className="weather-top"><div><span>{t.temperature}</span><strong>{t.degree}</strong></div><Icon name="sun" size={52} /></div>
            <p>{t.condition}</p>
            <div className="forecast">
              <div><span>Пн</span><Icon name="sun" size={18}/><b>14°</b></div>
              <div><span>Вт</span><Icon name="sun" size={18}/><b>16°</b></div>
              <div><span>Ср</span><Icon name="sun" size={18}/><b>13°</b></div>
              <div><span>Чт</span><Icon name="sun" size={18}/><b>11°</b></div>
            </div>
            <button>{t.more}<Icon name="arrow" size={16}/></button>
          </aside>
        </section>

        <section className="content-grid">
          <div className="main-column">
            <div className="section-heading"><h2>{t.topNews}</h2><a href="#">{t.allNews}<Icon name="arrow" size={17}/></a></div>
            <div className="news-grid">
              {articles.slice(1).map((article) => (
                <article className="news-card" key={article.title}>
                  <div className="news-image"><img src={article.image} alt="" /><span>{article.category}</span></div>
                  <h3>{article.title}</h3>
                  <div className="news-meta"><time>{article.time}</time><a href="#">{t.read}<Icon name="arrow" size={14}/></a></div>
                </article>
              ))}
            </div>
          </div>

          <aside className="side-column">
            <div className="topics">
              <h3>{t.topics}</h3>
              {['Москва', 'Технологии', 'Спорт', 'Экономика'].map((topic, i) => (
                <a href="#" key={topic}><span>0{i + 1}</span><b>{topic}</b><Icon name="arrow" size={15}/></a>
              ))}
            </div>
            <div className="market-card">
              <h3>{t.market}</h3>
              <div><span>Московская биржа</span><b>3 245,12 <em>+0.84%</em></b></div>
              <div><span>{t.currency}</span><b>USD 92,40 <em>+0.12%</em></b></div>
            </div>
          </aside>
        </section>
      </main>

      <footer><div className="brand"><span>N</span>OVA</div><p>{t.footer}</p><time>2026</time></footer>
    </div>
  )
}

export default App
