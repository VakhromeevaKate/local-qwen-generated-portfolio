import React from 'react'
import ContactCard from './ContactCard'
import SkillList from './SkillList'

interface HomeProps {}

const Home: React.FC<HomeProps> = () => {
  return (
    <section className="home-section">
      <div className="hero">
        <h1>Василий Иванов</h1>
        <p>Фронтенд-разработчик</p>
      </div>
      <div className="bio">
        <p>
          Я фронтенд-разработчик с опытом в создании современных веб-приложений. Мой опыт включает разработку
          интерфейсов, оптимизацию производительности и интеграцию с бэкендами.
        </p>
        <SkillList skills={[]} />
      </div>
      <div className="contact">
        <h2>Контакты</h2>
        <ContactCard
          email={'vasilyivanov@example.com'}
          phone={'+1(234)567-89-01'}
          linkedin={'-'}
          github={''}
          telegram={'https://t.me/vasilyivanov_example'}
        />
      </div>
    </section>
  )
}

export default Home