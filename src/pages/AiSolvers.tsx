import { useState } from 'react';
import { Check, Copy, Download, RotateCcw } from 'lucide-react';
import DocsHeader from '../components/docs/DocsHeader';
import Section from '../components/docs/Section';
import './ai-solvers.css';

const root = '/ai-solvers/';
const signatures = [
  ['ai-solvers', 'AI Solvers', 'Marca coletiva para canais, materiais e encontros de quem resolve problemas com IA.', 144],
  ['ai-solver', 'AI Solver', 'Uma pessoa, uma identidade. Use no perfil, em uma apresentação pessoal ou no portfólio.', 128],
  ['movimento', 'The Rise of Solvers', 'Nome do movimento. Use na abertura de um encontro, no manifesto ou em um convite.', 196],
  ['simbolo', 'Símbolo', 'Em avatares, ícones e espaços pequenos onde a marca já está identificada.', 24],
  ['rafael-milagre', 'Rafael Milagre', 'Assinatura pessoal de Rafael como AI Solver. Use no crédito de vídeos e palestras dele.', 168],
  ['viver-de-ia', 'Com Viver de IA', 'Para materiais realizados com a Viver de IA. Mantenha as duas marcas e o separador juntos.', 304],
] as const;
const inks = [['navy', 'Azul'], ['branco', 'Branco'], ['preto', 'Preto']] as const;
const palette = [
  ['Azul-marinho', '#0A1F3B', 'var(--via-navy)'],
  ['Branco', '#FFFFFF', 'var(--via-white)'],
  ['Cinza claro', '#F7F8FA', '#F7F8FA'],
  ['Preto', '#000000', 'var(--via-black)'],
];
const samples = [
  ['post', 'Post', '1080 × 1350', 'Quem usou de novo?'],
  ['avatar', 'Avatar', '1080 × 1080', 'Símbolo de AI Solvers'],
  ['story', 'Story', '1080 × 1920', 'O que você resolveu com IA?'],
  ['fecho', 'Fecho de vídeo', '1080 × 1920', 'The Rise of Solvers. O futuro pertence a quem resolve (with AI)'],
  ['palco', 'Tela de palco', '1920 × 1080', 'The Rise of Solvers. O futuro pertence a quem resolve (with AI)'],
  ['credito', 'Crédito de vídeo', '792 × 228', 'Rafael Milagre, AI Solver'],
  ['linkedin', 'Capa de LinkedIn', '1584 × 396', 'Rafael Milagre, AI Solver. O futuro pertence a quem resolve (with AI)'],
];

function Downloads({ stem, title }: { stem: string; title: string }) {
  return <div className="vds-as-row">
    {['svg', 'png'].map(ext => (
      <a key={ext} className="vds-as-button" href={root + stem + '.' + ext} download
        aria-label={'Baixar ' + title + ' em ' + ext.toUpperCase()}>
        <Download size={15} aria-hidden />{ext.toUpperCase()}
      </a>
    ))}
  </div>;
}

function Signatures() {
  const [index, setIndex] = useState(0);
  const [ink, setInk] = useState<(typeof inks)[number][0]>('navy');
  const [name, title, use, min] = signatures[index];
  const stem = name + (ink === 'navy' ? '' : '-' + ink);
  return <div className="vds-as-picker">
    <div className="vds-as-row vds-as-options" role="group" aria-label="Assinatura">
      {signatures.map(([slug, label], i) => (
        <button type="button" key={slug} aria-pressed={index === i} data-sign={slug}
          onClick={() => setIndex(i)}>{label}</button>
      ))}
    </div>
    <div className="vds-as-preview" data-color={ink}>
      <img src={root + stem + '.svg'} alt={title} data-mark={name} />
    </div>
    <div className="vds-as-bar">
      <div className="vds-as-row vds-as-options" role="group" aria-label="Cor da assinatura">
        {inks.map(([id, label]) => <button key={id} type="button" data-ink={id} aria-pressed={ink === id}
          onClick={() => setInk(id)}>{label}</button>)}
      </div>
      <div className="vds-as-files"><Downloads stem={stem} title={title} /></div>
    </div>
    <div className="vds-as-caption" aria-live="polite">
      <p>{use}</p><span>Largura mínima de {min} px</span>
    </div>
  </div>;
}

function Palette() {
  const [copied, setCopied] = useState('');
  const [message, setMessage] = useState('');
  const copy = async (hex: string) => {
    try {
      await navigator.clipboard.writeText(hex);
      setCopied(hex);
      setMessage('Cor ' + hex + ' copiada.');
    } catch {
      setCopied('');
      setMessage('Selecione o código para copiar manualmente. ' + hex);
    }
  };
  return <>
    <div className="vds-as-palette">
      {palette.map(([label, hex, bg]) => (
        <button type="button" key={hex} onClick={() => copy(hex)} aria-label={'Copiar ' + label + ' ' + hex}>
          <span style={{ backgroundColor: bg }} />
          <strong>{label}</strong>
          <span>{hex}{copied === hex ? <Check size={14} aria-hidden /> : <Copy size={14} aria-hidden />}</span>
        </button>
      ))}
    </div>
    <div className="vds-as-status" role="status">{message}</div>
  </>;
}

function Motion() {
  const [replay, setReplay] = useState(0);
  return <div className="vds-as-motion">
    <div className="vds-as-pair" key={replay} data-play={replay > 0}>
      <img src={root + 'simbolo.svg'} alt="" />
      <img src={root + 'simbolo.svg'} alt="" />
    </div>
    <button className="vds-as-button" type="button" onClick={() => setReplay(value => value + 1)}>
      <RotateCcw size={15} aria-hidden />Ver movimento
    </button>
  </div>;
}

export default function AiSolvers() {
  return <div className="vds-as">
    <DocsHeader eyebrow="Movimentos · The Rise of Solvers" title="AI Solvers"
      lede="Um AI Solver usa inteligência artificial para resolver um problema real e volta para descobrir se a solução entrou na rotina de alguém." />
    <div className="vds-as-row">
      <a className="vds-as-button vds-as-primary" href={root + 'ai-solvers.zip'} download>
        <Download size={17} aria-hidden />Baixar kit completo
      </a>
      <a className="vds-as-button" href={root + 'modelos.html'}>Editar um modelo</a>
      <a className="vds-as-button" href="#aplicacoes">Ver aplicações</a>
    </div>

    <Section id="assinaturas" title="Assinaturas">
      <Signatures />
    </Section>
    <Section id="simbolo" title="Os dois traços do S">
      <div className="vds-as-split">
        <Motion />
        <div className="vds-as-text">
          <h3>A primeira versão e a volta</h3>
          <p>Um traço representa quem constrói. O outro representa quem escolhe usar de novo. Os dois se encaixam, com um corte em diagonal que se repete nas peças.</p>
          <h3>Área de proteção</h3>
          <p>Deixe em cada lado um espaço de pelo menos metade da altura do símbolo. Preserve a proporção, os cortes e o espaço entre os traços.</p>
          <h3>Em movimento</h3>
          <p>Os traços se aproximam em duas entradas de 320 ms, com 160 ms de intervalo entre os inícios. Segure o símbolo completo. Com movimento reduzido, use a marca estática.</p>
        </div>
      </div>
    </Section>
    <Section id="cores" title="Cores e tipografia">
      <Palette />
      <div className="vds-as-split vds-as-type">
        <div>
          <p className="vds-as-display">Quem usou<br />de novo?</p>
          <span>Geist · 600 · títulos e perguntas</span>
        </div>
        <div>
          <p>Qual problema você resolveu com IA? Mostre como era antes e o que mudou para a pessoa que usa sua solução.</p>
          <span>Geist · 400 a 500 · texto</span>
          <p className="vds-as-mono">01 / 02 &nbsp; PRIMEIRO USO</p>
          <span>Geist Mono · 500 · números e legendas</span>
        </div>
      </div>
      <p className="vds-as-note">Prefira azul-marinho sobre branco. Use a marca branca em fundo azul-marinho e reserve a preta para reprodução em uma cor. Evite aplicar sobre fotos com pouco contraste.</p>
    </Section>
    <Section id="voz" title="Como a gente fala">
      <div className="vds-as-statement">O futuro pertence a quem resolve <span>(with AI)</span></div>
      <div className="vds-as-split vds-as-text">
        <div><h3>Uma pessoa pode dizer</h3><p>“Eu sou AI Solver.” Ou, entre pares, “Sou Solver”. AI Solvers reúne essas pessoas. The Rise of Solvers é o nome do movimento.</p></div>
        <div><h3>Uma história começa assim</h3><p>“Toda sexta a equipe copiava pedidos à mão. Testei uma forma de organizar a lista com IA.” Depois, pergunte quem usou de novo e conte só o que conseguiu verificar.</p></div>
      </div>
    </Section>
    <Section id="aplicacoes" title="Aplicações">
      <div className="vds-as-examples">
        {samples.map(([slug, label, dimensions, alt]) => (
          <article key={slug} data-sample={slug}>
            <div className="vds-as-frame"><img src={root + 'aplicacoes/' + slug + '.svg'} alt={alt} /></div>
            <div className="vds-as-bar">
              <div><h3>{label}</h3><span>{dimensions} px</span></div>
              <Downloads stem={'aplicacoes/' + slug} title={label} />
            </div>
          </article>
        ))}
      </div>
    </Section>
    <Section id="arquivos" title="Kit da marca">
      <p className="vds-as-note">O kit traz as seis assinaturas em três cores, sete aplicações, modelos com texto editável e as regras de uso. Prefira SVG para ampliar a arte sem perder definição. Use PNG para redes sociais e e-mail.</p>
      <div className="vds-as-row">
        <a className="vds-as-button vds-as-primary" href={root + 'ai-solvers.zip'} download><Download size={17} aria-hidden />Baixar kit completo</a>
        <a className="vds-as-button" href={root + 'guia.md'} download>Guia de uso</a>
        <a className="vds-as-button" href={root + 'tokens.json'} download>Tokens JSON</a>
      </div>
    </Section>
  </div>;
}
