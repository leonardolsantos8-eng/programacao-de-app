import { useState } from 'react'
import './styles.css'

export default function Cadastrar(){
    
        const [nome, setNome] = useState('')
        const [email, setEmail] = useState('')
        const [telefone, setTelefone] = useState('')
        const [mensagem, setMensagem] = useState('')
        const [erro, setErro] = useState('')

        async function cadastrarCliente(event) {
            event.preventDefault()
            setMensagem('')
            setErrorHandler('')
        try{
            await api.post('/usuarios',{nome, email, telefone })
            setNome('')
            setEmail('')
            setTelefone('')
            setMensagem('')
        } catch (error){
            console.log('Erro ao cadastrar usuário: ', error)
            setErro('Não foi possível cadastrar no momento.')
        }
        }


        //Formulário HTML
        return(
            
        )
    }