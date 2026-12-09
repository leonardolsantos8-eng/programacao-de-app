import { useEffect, useState } from 'react'
import './styles.css'
import api from '../../services/api'

export default function UsuariosPage() {
  const [usuarios, setUsuarios] = useState([])

  useEffect(() => {
    async function carregarDados() {
      try {
        const response = await api.get('/clientes')
        setUsuarios(response.data)
      } catch (error) {
        console.error('Erro ao buscar dados dos usuários:', error)
      }
    }

    carregarDados()
  }, [])
  return(
    <div>
        <h1>Usuários cadastrados</h1>
        <p>onsulte os usuários cadastrados no sitema.</p>
        <ul>
            {usuarios.map(usuario =>(
                <li key={usuario.email}>
                    <div>
                    {usuario.nome}
                    {usuario.email}
                    {usuario.telefone}
                    </div>
                </li>
            ))}
        </ul>
    </div>

  )

}