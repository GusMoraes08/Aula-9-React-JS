import {useEffect, useState} from 'react'

function Quadrado() {
    const [numero, setNumero] = useState(1);
    const [quadrado, setquadrado] = useState(1);

    const anterior = () => {
        setNumero(numero - 1);
    }

    const proximo = () => {
        setNumero(numero + 1);
    }

    const quadradoNumero = () => {
        setNumero(numero + numero);
    }

    useEffect(() => {
        quadradoNumero();
    },[])

    return (
        <div>
            <div style={{display: "flex"}}>
                <button onClick={anterior} disabled={numero === 1}>-</button>
                <p>{numero}</p>
                <button onClick={proximo} disabled= {numero === 10}>+</button>
            </div>
            <br />
            <p>O quadrado de {numero} é: {quadrado} </p>
        </div>
    )
}

export default Quadrado;