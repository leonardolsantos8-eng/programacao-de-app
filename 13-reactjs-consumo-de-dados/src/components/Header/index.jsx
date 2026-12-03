import { Link,NavLink } from 'react-router-dom'
import './styles.css'

export default function Header(){
    return(
        <header>
        <Link to='/'>Gestão SENAI</Link>
        
        <nav>
            <NavLink to='/cadastrar'>Cadastrar</NavLink>
            <NavLink to='/clientes'>Clientes</NavLink>
        </nav>
        </header>
    )
}