import { useState } from 'react'
import './App.css'

function App() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    role: 'user',
    agreeToTerms: false
  })

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    alert('Formulario enviado con éxito checkea la consola!')
    console.log('Datos enviados:', formData)
  }

  return (
    <>
      <h1>Formulario Interactivo</h1>
      <div className="card">
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="fullName">Nombre Completo</label>
            <input
              type="text"
              id="fullName"
              name="fullName"
              className="form-input"
              value={formData.fullName}
              onChange={handleChange}
              placeholder="Juan Pérez"
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Correo Electrónico</label>
            <input
              type="email"
              id="email"
              name="email"
              className="form-input"
              value={formData.email}
              onChange={handleChange}
              placeholder="juan@ejemplo.com"
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Contraseña</label>
            <input
              type="password"
              id="password"
              name="password"
              className="form-input"
              value={formData.password}
              onChange={handleChange}
              placeholder="••••••••"
            />
          </div>

          <div className="form-group">
            <label htmlFor="role">Rol</label>
            <select
              id="role"
              name="role"
              className="form-input"
              value={formData.role}
              onChange={handleChange}
            >
              <option value="user">Usuario</option>
              <option value="developer">Desarrollador</option>
              <option value="designer">Diseñador</option>
              <option value="admin">Administrador</option>
            </select>
          </div>

          <div className="form-group" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <input
              type="checkbox"
              id="agreeToTerms"
              name="agreeToTerms"
              checked={formData.agreeToTerms}
              onChange={handleChange}
              style={{ width: 'auto' }}
            />
            <label htmlFor="agreeToTerms" style={{ margin: 0, cursor: 'pointer' }}>
              Acepto los términos y condiciones
            </label>
          </div>

        </form>

        <div className="live-preview">
          <h3>Estado en Tiempo Real (useState)</h3>
          <div className="data-row">
            <span className="data-label">Nombre:</span>
            <span className="data-value">{formData.fullName || '-'}</span>
          </div>
          <div className="data-row">
            <span className="data-label">Email:</span>
            <span className="data-value">{formData.email || '-'}</span>
          </div>
          <div className="data-row">
            <span className="data-label">Contraseña:</span>
            <span className="data-value">{formData.password ? '••••••' : '-'}</span>
          </div>
          <div className="data-row">
            <span className="data-label">Rol:</span>
            <span className="data-value" style={{ textTransform: 'capitalize' }}>{formData.role}</span>
          </div>
          <div className="data-row">
            <span className="data-label">Términos:</span>
            <span className="data-value" style={{ color: formData.agreeToTerms ? '#4ade80' : '#f87171' }}>
              {formData.agreeToTerms ? 'Aceptado' : 'Pendiente'}
            </span>
          </div>
        </div>
        
        <div style={{ marginTop: '1.5rem', textAlign: 'right' }}>
            <button type="submit" onClick={handleSubmit}>
              Enviar Datos
            </button>
        </div>
      </div>
    </>
  )
}

export default App
