import React from 'react'

const textModal = {
    fontFamily: 'Arial',
    color: '#031a3c',
}

const modalStyle = {
    marginBottom: '10px',
    border: '1px solid #031a3c',
    padding: '8px 12px',
    borderRadius: '5px',
    maxWidth: '400px'
}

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

const Promocao = ({promo, setPromo}) => {
    if(promo) {
        return (
            <div style={modalStyle}>
                <p style={textModal}>Promoção do dia!!</p>
                <p style={textModal}>Todos os produtos com 30% OFF</p>
                {/* <button style={bntStyle} onClick={() => setPromo(false)}>FECHAR</button> */}
            </div>
        )
    }
}

export default Promocao;