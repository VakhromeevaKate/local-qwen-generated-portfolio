import React from 'react'
import ProjectCard from './ProjectCard'

interface Project {
  id: number
  title: string
  description: string
  link: string
  github: string
}

const projects: Project[] = [
  {
    id: 1,
    title: 'React Todo App',
    description: 'Веб-приложение для управления задачами с использованием React и TypeScript.',
    link: '/demo/todo',
    github: 'https://github.com/vasilyivanov/react-todo',
  },
  {
    id: 2,
    title: 'E-commerce Store',
    description: 'Интернет-магазин с функционалом управления товарами и заказами.',
    link: '/demo/ecommerce',
    github: 'https://github.com/vasilyivanov/ecommerce-store',
  },
  {
    id: 3,
    title: 'Weather Dashboard',
    description: 'Приложение для отображения погоды в разных городах с использованием API OpenWeather.',
    link: '/demo/weather',
    github: 'https://github.com/vasilyivanov/weather-dashboard',
  },
  {
    id: 4,
    title: 'Blog App',
    description: 'Блог с возможностью создания и редактирования статей.',
    link: '/demo/blog',
    github: 'https://github.com/vasilyivanov/blog-app',
  },
  {
    id: 5,
    title: 'Chat App',
    description: 'Простое приложение для общения между пользователями.',
    link: '/demo/chat',
    github: 'https://github.com/vasilyivanov/chat-app',
  },
  {
    id: 6,
    title: 'Portfolio Website',
    description: 'Ваша визитка, которую вы сейчас просматриваете.',
    link: '/demo/portfolio',
    github: 'https://github.com/vasilyivanov/portfolio',
  },
]

const Portfolio: React.FC = () => {
  return (
    <section className="portfolio-section">
      <h1>Мои проекты</h1>
      <div className="project-grid">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  )
}

export default Portfolio