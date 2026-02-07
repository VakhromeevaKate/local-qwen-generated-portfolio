import React from 'react'

interface ProjectCardProps {
  project: {
    id: number
    title: string
    description: string
    link: string
    github: string
  }
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  return (
    <div className="project-card">
      <h2>{project.title}</h2>
      <p>{project.description}</p>
      <div className="project-actions">
        <a href={project.link} target="_blank" rel="noopener noreferrer">
          Посмотреть демо
        </a>
        <a href={project.github} target="_blank" rel="noopener noreferrer">
          GitHub
        </a>
      </div>
    </div>
  )
}

export default ProjectCard