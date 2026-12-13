import { useMemo, useState } from 'react'
import './App.css'

const cars = [
  { id: 1, name: 'Porsche 911 Carrera', type: 'Спорткар', year: 2024, price: 'от $128 700', image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1000&q=85', power: '388 л.с.', speed: '293 км/ч' },
  { id: 2, name: 'Mercedes-Benz G-Class', type: 'Внедорожник', year: 2025, price: 'от $149 400', image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1000&q=85', power: '443 л.с.', speed: '220 км/ч' },
  { id: 3, name: 'BMW M4 Competition', type: 'Спорткар', year: 2024, price: 'от $82 200', image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1000&q=85', power: '523 л.с.', speed: '290 км/ч' },
]

function showCar(car) {
  console.log(`Вы выбрали ${car.name} (${car.year}) — ${car.power}. Цена: ${car.price}.`)
}

function calculateTrip(distance, consumption = 10, fuelPrice = 0.75) {
  return Math.round((distance * consumption / 100) * fuelPrice * 100) / 100
}

function App() {
  const [query, setQuery] = useState('')
  const [favorites, setFavorites] = useState([])
  const filteredCars = useMemo(() => cars.filter((car) => `${car.name} ${car.type}`.toLowerCase().includes(query.toLowerCase())), [query])

  function toggleFavorite(id) {
    setFavorites((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id])
    console.log(favorites.includes(id) ? 'Удалено из избранного' : 'Добавлено в избранное')
  }

  return (
    <main className="page-shell">
      <header className="topbar">
        <a className="brand" href="#home"><span className="brand-mark">A</span> AUTOHAUS<span className="brand-dot">.</span></a>
        <nav><a href="#cars">Автомобили</a><a href="#about">О проекте</a></nav>
        <a className="top-cta" href="#cars">Выбрать авто ↗</a>
      </header>

      <section className="intro" id="home">
        <p className="eyebrow"><span /> АВТОМОБИЛИ С ХАРАКТЕРОМ</p>
        <h1>Найди машину<br />под <em>свой стиль.</em></h1>
        <p className="intro-text">Подборка автомобилей, в которых сочетаются дизайн, комфорт и удовольствие от дороги.</p>
        <a className="hero-button" href="#cars">Смотреть автомобили ↓</a>
      </section>

      <section className="collection" id="cars">
        <div className="section-heading"><div><p className="eyebrow dark"><span /> КОЛЛЕКЦИЯ</p><h2>Выбирай свой <em>автомобиль</em></h2></div>
          <label className="search"><span>⌕</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Поиск автомобиля" aria-label="Поиск автомобиля" /></label>
        </div>
        <div className="car-grid">
          {filteredCars.map((car) => (
            <article className="car-card" key={car.id}>
              <div className="car-picture"><img src={car.image} alt={car.name} /><button className={`favorite ${favorites.includes(car.id) ? 'active' : ''}`} onClick={() => toggleFavorite(car.id)} aria-label={favorites.includes(car.id) ? 'Убрать из избранного' : 'Добавить в избранное'}>{favorites.includes(car.id) ? '♥' : '♡'}</button></div>
              <div className="car-info"><div className="car-meta"><span>{car.type}</span><span>{car.year}</span></div><h3>{car.name}</h3><div className="specs"><span><small>МОЩНОСТЬ</small>{car.power}</span><span><small>СКОРОСТЬ</small>{car.speed}</span></div><div className="card-bottom"><strong>{car.price}</strong><button onClick={() => showCar(car)}>Подробнее ↗</button></div></div>
            </article>
          ))}
          {filteredCars.length === 0 && <p className="empty-state">Автомобиль не найден. Попробуйте другой запрос.</p>}
        </div>
      </section>

      <section className="about" id="about"><p className="eyebrow"><span /> AUTOHAUS</p><p>Помогаем найти автомобиль, который подходит именно вам. Выбирайте, сравнивайте и открывайте новые маршруты.</p></section>
      <footer><a className="brand" href="#home"><span className="brand-mark">A</span> AUTOHAUS<span className="brand-dot">.</span></a><span>© 2025 · Автомобили с характером</span><a href="mailto:hello@autohaus.example">Связаться ↗</a></footer>
    </main>
  )
}

console.log(`Пример: поездка на 250 км обойдётся примерно в $${calculateTrip(250)} на топливо.`)

export default App
