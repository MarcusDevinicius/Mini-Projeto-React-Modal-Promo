import React from 'react'
import Promocao from './Promocao';
import Button from './Button';
import Botao from './Botao';

function App() {

  const [promo, setPromo] = React.useState(false);

  return (
    <>
      <h1 style={{color: '#031a3c', fontFamily: 'Arial'}}>{promo ? 'Promoção!!' : ''}</h1>
      <Promocao promo={promo} setPromo={setPromo}/>
      {/* <Button setPromo={setPromo}/> */}
      <Botao promo={promo} setPromo={setPromo}/>
    </>
  )
}

export default App
