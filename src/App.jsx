import { useMemo, useState } from 'react'
import { passeios, galeria, WHATS } from './data/passeios.js'

const wa = (msg) => `https://wa.me/${WHATS}?text=${encodeURIComponent(msg)}`
const brl = (v) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 })

function Esforco({ nivel }) {
  const rotulo = ['', 'Leve', 'Moderado', 'Intenso'][nivel]
  return (
    <span className="esforco" title={`Esforço ${rotulo}`}>
      {[1, 2, 3].map((i) => <i key={i} className={i <= nivel ? 'on' : ''} />)}
      <em>{rotulo}</em>
    </span>
  )
}

export default function App() {
  const [tipo, setTipo] = useState('todos')
  const [esforcoMax, setEsforcoMax] = useState(3)
  const [sel, setSel] = useState(passeios[0].id)
  const [pessoas, setPessoas] = useState(2)
  const [data, setData] = useState('')
  const [privativo, setPrivativo] = useState(false)
  const [foto, setFoto] = useState(null)

  const lista = useMemo(
    () => passeios.filter((p) => (tipo === 'todos' || p.tipo === tipo) && p.esforco <= esforcoMax),
    [tipo, esforcoMax],
  )
  const escolhido = passeios.find((p) => p.id === sel) || passeios[0]
  const total = escolhido.preco * pessoas * (privativo ? 1.8 : 1)
  const msgReserva = `Olá! Quero reservar o passeio "${escolhido.nome}" (${privativo ? 'privativo' : 'compartilhado'}) para ${pessoas} pessoa(s)${data ? ` no dia ${data.split('-').reverse().join('/')}` : ''}. Total estimado: ${brl(total)}. Pode confirmar a disponibilidade?`

  return (
    <div className="site">
      <header className="topo">
        <a className="marca" href="#inicio">
          <img src="/images/favicon.png" alt="" />
          <span>Maré de Areia<small>PASSEIOS · BARREIRINHAS/MA</small></span>
        </a>
        <nav>
          <a href="#roteiros">Roteiros</a>
          <a href="#dia">Como é o dia</a>
          <a href="#galeria">Galeria</a>
          <a href="#duvidas">Dúvidas</a>
        </nav>
        <a className="btn btn-coral" href={wa('Olá! Quero informações sobre os passeios da Maré de Areia.')} target="_blank" rel="noreferrer">Reservar no WhatsApp</a>
      </header>

      <section className="hero" id="inicio">
        <div className="hero-painel">
          <p className="kicker">Lençóis Maranhenses · saídas de Barreirinhas</p>
          <h1>A maré sobe.<br /><span>A areia fica.</span></h1>
          <p className="hero-sub">
            Lagoas cristalinas entre dunas brancas, rio, praia e pôr do sol — escolha o roteiro pelo seu ritmo,
            não pelo relógio dos outros. Grupos pequenos, guia local e busca na sua hospedagem no centro.
          </p>
          <form className="buscador" onSubmit={(e) => { e.preventDefault(); document.getElementById('roteiros')?.scrollIntoView({ behavior: 'smooth' }) }}>
            <label>Quero ver
              <select value={tipo} onChange={(e) => setTipo(e.target.value)}>
                <option value="todos">Todos os roteiros</option>
                <option value="lagoas">Lagoas e dunas</option>
                <option value="rio">Rio Preguiças</option>
                <option value="praia">Praia e vila</option>
                <option value="aventura">Aventura</option>
              </select>
            </label>
            <label>Esforço até
              <select value={esforcoMax} onChange={(e) => setEsforcoMax(Number(e.target.value))}>
                <option value={1}>Leve</option>
                <option value={2}>Moderado</option>
                <option value={3}>Intenso</option>
              </select>
            </label>
            <button className="btn btn-teal" type="submit">Ver {lista.length} roteiro{lista.length === 1 ? '' : 's'}</button>
          </form>
          <ul className="hero-dados">
            <li><strong>6</strong> roteiros</li>
            <li><strong>8h–15h30</strong> saídas</li>
            <li><strong>Grupos</strong> pequenos</li>
          </ul>
        </div>
        <div className="hero-foto">
          <img src="/images/hero.webp" alt="Lagoa azul entre dunas brancas dos Lençóis Maranhenses" />
          <div className="hero-bilhete">
            <span>Mais procurado</span>
            <strong>Lagoa Bonita ao entardecer</strong>
            <em>a partir de {brl(140)} / pessoa</em>
          </div>
        </div>
      </section>

      <main>
        <section className="secao" id="roteiros">
          <div className="secao-cab">
            <h2>Roteiros como bilhetes: <span>preço na cara, sem letra miúda</span></h2>
            <p>Cada bilhete mostra duração, saída, esforço e o que está incluído. Toque em “Reservar este” e o simulador abaixo já monta sua mensagem.</p>
          </div>
          <div className="bilhetes">
            {lista.map((p) => (
              <article className="bilhete" key={p.id}>
                <img src={p.img} alt={p.nome} loading="lazy" />
                <div className="bilhete-meio">
                  <h3>{p.nome}</h3>
                  <p>{p.desc}</p>
                  <div className="meta">
                    <span>◷ {p.duracao}</span><span>Saída {p.saida}</span><Esforco nivel={p.esforco} />
                  </div>
                  <ul className="inclui">{p.inclui.map((i) => <li key={i}>{i}</li>)}</ul>
                </div>
                <div className="canhoto">
                  <small>{p.unidade || 'por pessoa'}</small>
                  <strong>{brl(p.preco)}</strong>
                  <button className="btn btn-coral" onClick={() => { setSel(p.id); document.getElementById('reserva')?.scrollIntoView({ behavior: 'smooth' }) }}>Reservar este</button>
                </div>
              </article>
            ))}
            {lista.length === 0 && <p className="vazio">Nenhum roteiro com esse filtro — afrouxe o esforço ou fale com a gente no WhatsApp que montamos um sob medida.</p>}
          </div>
        </section>

        <section className="secao dia" id="dia">
          <div className="secao-cab">
            <h2>Como é o dia <span>na Lagoa Bonita</span></h2>
          </div>
          <ol className="linha-tempo">
            <li><strong>14h30</strong><span>Busca na hospedagem (centro de Barreirinhas) e travessia de balsa.</span></li>
            <li><strong>15h15</strong><span>Trilha de areia de 4x4 até a base da escadaria do parque.</span></li>
            <li><strong>15h40</strong><span>Subida e primeira vista: o mar de dunas se abre inteiro.</span></li>
            <li><strong>16h–18h</strong><span>Caminhada curta e banho nas lagoas, no seu ritmo.</span></li>
            <li><strong>18h10</strong><span>Pôr do sol da crista e retorno com a luz caindo.</span></li>
          </ol>
          <div className="leve">
            <h3>O que levar</h3>
            <p>Roupa de banho por baixo, protetor solar, chapéu, óculos de sol, toalha leve e uma garrafa de água. Deixe o resto: areia fina e celular não combinam sem capinha à prova d’água.</p>
          </div>
        </section>

        <section className="secao" id="galeria">
          <div className="secao-cab"><h2>Postais <span>sem filtro</span></h2></div>
          <div className="galeria">
            {galeria.map(([src, legenda], i) => (
              <figure key={src + i} className={i % 3 === 0 ? 'alta' : ''} onClick={() => setFoto([src, legenda])}>
                <img src={src} alt={legenda} loading="lazy" />
                <figcaption>{legenda}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="secao reserva" id="reserva">
          <div className="reserva-card">
            <div>
              <h2>Monte sua reserva</h2>
              <p>Simule o total e envie pelo WhatsApp. Confirmamos disponibilidade e ponto de busca na conversa — sem pagamento antecipado nesta etapa.</p>
              <div className="total"><small>Total estimado</small><strong>{brl(total)}</strong><span>{privativo ? 'roteiro privativo (estimativa)' : `${brl(escolhido.preco)} × ${pessoas} pessoa(s)`}</span></div>
            </div>
            <form onSubmit={(e) => e.preventDefault()}>
              <label>Roteiro
                <select value={sel} onChange={(e) => setSel(e.target.value)}>
                  {passeios.map((p) => <option key={p.id} value={p.id}>{p.nome} — {brl(p.preco)}</option>)}
                </select>
              </label>
              <div className="dois">
                <label>Data<input type="date" value={data} onChange={(e) => setData(e.target.value)} /></label>
                <label>Pessoas
                  <span className="stepper">
                    <button type="button" onClick={() => setPessoas(Math.max(1, pessoas - 1))}>−</button>
                    <strong>{pessoas}</strong>
                    <button type="button" onClick={() => setPessoas(Math.min(20, pessoas + 1))}>+</button>
                  </span>
                </label>
              </div>
              <label className="check">
                <input type="checkbox" checked={privativo} onChange={(e) => setPrivativo(e.target.checked)} />
                Quero privativo (só meu grupo, horário flexível)
              </label>
              <a className="btn btn-coral grande" href={wa(msgReserva)} target="_blank" rel="noreferrer">Enviar reserva pelo WhatsApp</a>
              <small className="obs">Atendimento pelo (98) 97001-2213, todos os dias das 7h às 21h.</small>
            </form>
          </div>
        </section>

        <section className="secao" id="duvidas">
          <div className="secao-cab"><h2>Dúvidas <span>de quem vem pela primeira vez</span></h2></div>
          <div className="faq">
            {[
              ['Qual a melhor época para as lagoas cheias?', 'Em geral, de junho a setembro, depois do período de chuvas. Fora disso os roteiros de rio, praia e pôr do sol continuam valendo muito a pena.'],
              ['Vocês buscam na hospedagem?', 'Sim, nas hospedagens do centro de Barreirinhas. Para outras regiões, combinamos um ponto de encontro pelo WhatsApp.'],
              ['Criança pode ir?', 'Pode. Para os circuitos de lagoa, recomendamos a partir de 5 anos pelo sobe-e-desce de duna; o Rio Preguiças é o mais tranquilo para os pequenos.'],
              ['E se chover?', 'Chuva passageira não cancela o passeio. Se as condições impedirem a saída com segurança, remarcamos ou devolvemos o valor pago.'],
              ['Preciso pagar para reservar?', 'Nesta etapa, não: você simula aqui, manda pelo WhatsApp e confirmamos a vaga. As condições de pagamento são combinadas na conversa.'],
            ].map(([q, a]) => (
              <details key={q}><summary>{q}</summary><p>{a}</p></details>
            ))}
          </div>
        </section>
      </main>

      <footer>
        <div>
          <strong>Maré de Areia Passeios</strong>
          <p>Barreirinhas · Lençóis Maranhenses · MA<br />Saídas diárias conforme o roteiro, das 8h às 15h30.</p>
        </div>
        <a className="btn btn-teal" href={wa('Olá! Quero informações sobre os passeios da Maré de Areia.')} target="_blank" rel="noreferrer">(98) 97001-2213</a>
      </footer>

      {foto && (
        <div className="lightbox" onClick={() => setFoto(null)}>
          <img src={foto[0]} alt={foto[1]} />
          <p>{foto[1]}</p>
          <button aria-label="Fechar">✕</button>
        </div>
      )}

      <a className="whats-flutuante" href={wa('Olá! Quero informações sobre os passeios da Maré de Areia.')} target="_blank" rel="noreferrer" aria-label="Falar no WhatsApp">
        <svg viewBox="0 0 32 32" width="30" height="30" fill="#fff" aria-hidden="true"><path d="M16 3C9.4 3 4 8.3 4 14.9c0 2.6.8 5.1 2.4 7.2L4 29l7.1-2.3c1.5.8 3.2 1.2 4.9 1.2 6.6 0 12-5.3 12-11.9S22.6 3 16 3zm0 21.7c-1.6 0-3.1-.4-4.5-1.2l-.3-.2-3.4 1.1 1.1-3.3-.2-.3c-.9-1.5-1.4-3.2-1.4-4.9C7.3 10.2 11.2 6.3 16 6.3s8.7 3.9 8.7 8.7-3.9 9.7-8.7 9.7zm4.8-6.5c-.3-.1-1.6-.8-1.8-.9-.2-.1-.4-.1-.6.1-.2.3-.7.9-.8 1-.2.2-.3.2-.6.1-2.9-1.4-4.8-3.7-5.4-4.6-.1-.2 0-.4.1-.5l.5-.6c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.8-2c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.9.9-1.1 2.2-.2 3.9 1.2 2.3 2.7 4 4.6 5.3 1.7 1.2 2.4 1.3 3.2 1.1.5-.1 1.6-.6 1.8-1.3.2-.6.2-1.1.1-1.2 0-.1-.2-.2-.5-.3z"/></svg>
      </a>
    </div>
  )
}
