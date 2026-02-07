import React from 'react'

interface Skill {
  id: number
  name: string
}

interface SkillListProps {
  skills: Skill[]
}

const SkillList: React.FC<SkillListProps> = ({ skills }) => {
  return (
    <ul className="skill-list">
      {skills.map((skill) => (
        <li key={skill.id} className="skill-item">
          {skill.name}
        </li>
      ))}
    </ul>
  )
}

export default SkillList