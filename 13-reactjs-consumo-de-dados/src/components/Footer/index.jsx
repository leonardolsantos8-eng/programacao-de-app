import './styles.css'

export default function Footer(){
    const anoAtual = new Date().getFullYear()
    return(
        <footer>
            <p>
                &copy; {anoAtual} Todos os direitos reserva.
            </p>
            <p>SENAI - Bahia</p>
        </footer>
    )
}