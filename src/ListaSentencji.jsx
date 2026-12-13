import Sentencja from './Sentencja.jsx';

function ListaSentencji({ lista, onUsun, ulubione, onUlubiona }) {
  return (
    <section>
      <p>Liczba sentencji: {lista.length}</p>
      {lista.map((s) => (
        <Sentencja
          key={s.id}
          tekst={s.tekst}
          autor={s.autor}
          ulubiona={ulubione.includes(s.id)}
          onUlubiona={() => onUlubiona(s.id)}
          onUsun={() => onUsun(s.id)}
        />
      ))}
    </section>
  );
}

export default ListaSentencji;
