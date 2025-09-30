import '../styles/StartScreen.css';

const StartScreen = ({ startGame }) => {
  return (
    <div className='start'>
      <h1>Secret Word</h1>
      <p>clique no botão abaixo para iniciar</p>
      <button onClick={startGame}>Iniciar</button>
    </div>
  );
};

export default StartScreen;
