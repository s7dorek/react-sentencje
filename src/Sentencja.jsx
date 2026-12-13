import { useContext } from 'react';
import { MotywContext } from './MotywContext.js';

function Sentencja({ tekst, autor, ulubiona, onUlubiona, onUsun }) {
  const motyw = useContext(MotywContext);

  return (
    <article className={`sentencja ${motyw}`}>
      <p>{tekst}</p>
      {autor && <p className="autor">— {autor}</p>}
      <button onClick={onUlubiona}>
        {ulubiona ? '★ ulubiona' : '☆ dodaj do ulubionych'}
      </button>
      <button onClick={onUsun}>Usuń</button>
    </article>
  );
}

export default Sentencja;
