import React from 'react'

interface ContactCardProps {
  email: string
  phone: string
  linkedin: string
  github: string
  telegram: string
}

const ContactCard: React.FC<ContactCardProps> = ({ email, phone, linkedin, github, telegram }) => {
  return (
    <div className="contact-card">
      <h2>Контакты</h2>
      <p>
        <strong>Email:</strong> <a href={`mailto:${email}`}>{email}</a>
      </p>
      <p>
        <strong>Телефон:</strong> <a href={`tel:${phone}`}>{phone}</a>
      </p>
      <p>
        <strong>LinkedIn:</strong> <a href={linkedin} target="_blank" rel="noopener noreferrer">{linkedin}</a>
      </p>
      <p>
        <strong>GitHub:</strong> <a href={github} target="_blank" rel="noopener noreferrer">{github}</a>
      </p>
      <p>
        <strong>Telegram:</strong> <a href={telegram} target="_blank" rel="noopener noreferrer">{telegram}</a>
      </p>
    </div>
  )
}

export default ContactCard