import React from 'react'

const bntStyle = {
  fontFamily: 'Arial',
  fontWeight: '500',
  fontSize: '23px', 
  background: '#80b3ff',
  border: 'none',
  borderRadius: '5px',
  padding: '5px 8px',
  letterSpacing: '1px', 
  color: '#031a3c',
  cursor: 'pointer'
}

const Botao = ({promo, setPromo}) => {

    function hancleClick() {
        setPromo(!promo)
    }

  return (
    <div>
        <button onClick={hancleClick} style={bntStyle}>{!promo ? 'ABRIR PROMOÇÃO' : 'FECHAR PROMOÇÃO'}</button> 
    </div>
  )
}

export default Botao;