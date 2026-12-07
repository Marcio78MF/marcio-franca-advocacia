import type { Metadata } from 'next';
import Link from 'next/link';
import FAQ from '@/components/FAQ';
import TrackedLink from '@/components/TrackedLink';
import LeadForm from '@/components/LeadForm';
import SituationGuide from '@/components/SituationGuide';
import { SITE_CONFIG } from '@/lib/data';
import { gerarSchemaFAQ } from '@/lib/seo';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'BPC/LOAS em Rio Branco e no Acre',
  description:
    'Informações sobre BPC/LOAS para pessoas idosas e pessoas com deficiência em Rio Branco e no Acre. Requisitos, renda familiar, CadÚnico e análise de indeferimentos do INSS.',
  alternates: { canonical: '/' },
  openGraph: {
    title: 'BPC/LOAS em Rio Branco e no Acre | Márcio Jr. França Advocacia Jurídica',
    description:
      'Informações sobre BPC/LOAS para pessoas idosas e pessoas com deficiência em Rio Branco e no Acre. Requisitos, renda familiar, CadÚnico e análise de indeferimentos do INSS.',
    url: 'https://bpc.marciofranca.adv.br/',
    images: [
      {
        url: '/images/dr-marcio-jr-franca-hero-banner.jpg',
        width: 1200,
        height: 630,
        alt: 'BPC/LOAS em Rio Branco e no Acre — Márcio Jr. França Advocacia Jurídica',
      },
    ],
  },
};

const WHATSAPP_GERAL = `https://wa.me/${SITE_CONFIG.whatsapp}?text=${encodeURIComponent(
  'Olá Dr. Márcio Jr., gostaria de informações sobre o BPC/LOAS. [source=bpc-landing&area=bpc-loas&cta=hero-whatsapp]'
)}`;

const WHATSAPP_NEGADO = `https://wa.me/${SITE_CONFIG.whatsapp}?text=${encodeURIComponent(
  'Olá Dr. Márcio Jr., meu BPC foi negado/suspenso e quero análise. [source=bpc-landing&area=bpc-loas&cta=bpc-negado-whatsapp]'
)}`;

const REQUISITOS = [
  {
    titulo: 'Pessoa idosa (65 anos ou mais)',
    texto:
      'Exige-se idade mínima de 65 anos, renda familiar dentro do limite legal e inscrição regular no Cadastro Único. Não é necessário ter contribuído para o INSS.',
  },
  {
    titulo: 'Pessoa com deficiência',
    texto:
      'Deficiência de longo prazo — física, mental, intelectual ou sensorial — cujos efeitos perdurem por pelo menos 2 anos, analisada em avaliação biopsicossocial, somada ao requisito de renda familiar e ao CadÚnico atualizado.',
  },
];

const AVALIACAO_GERAL = [
  'Renda familiar dentro do limite legal previsto para o benefício.',
  'Inscrição atualizada no Cadastro Único (CadÚnico), com composição familiar correta.',
  'Nos pedidos por deficiência, avaliação biopsicossocial (médica e social) realizada pelo INSS/perícia.',
  'Documentos pessoais, comprovantes de residência e de composição do grupo familiar, conforme o caso.',
];

const MOTIVOS_NEGATIVA = [
  {
    titulo: 'Indeferimento por renda familiar',
    texto:
      'Quando o pedido é negado por renda, é importante conferir a composição do grupo familiar, os rendimentos considerados pelo INSS e as exclusões previstas em lei. Atualmente, os valores do Bolsa Família integram o cálculo da renda para o requerimento do BPC.',
  },
  {
    titulo: 'Perícia ou avaliação social ausente ou incompleta',
    texto:
      'Pedidos de pessoa com deficiência exigem avaliação médica e social. A falta de uma delas, ou a análise sem os documentos que você possui, pode comprometer o resultado.',
  },
  {
    titulo: 'Cadastro Único desatualizado',
    texto:
      'Divergências entre a composição familiar declarada no CadÚnico e a situação real são causa frequente de indeferimento. A correção do cadastro costuma ser o primeiro passo.',
  },
  {
    titulo: 'Benefício suspenso ou bloqueado',
    texto:
      'Um BPC já concedido pode ser suspenso ou bloqueado em revisão cadastral ou de renda. A situação pode ser regularizada administrativamente ou, quando necessário, discutida judicialmente.',
  },
];

const PASSOS = [
  {
    numero: '01',
    titulo: 'Análise da situação',
    texto:
      'Você envia a carta de concessão/indeferimento (quando houver), o CNIS e os documentos do CadÚnico. A leitura do caso concreto define o caminho adequado.',
  },
  {
    numero: '02',
    titulo: 'Requerimento, recurso ou ação judicial',
    texto:
      'Conforme o caso: requerimento inicial ao INSS, recurso administrativo ou ação na Justiça Federal, quando cabível.',
  },
  {
    numero: '03',
    titulo: 'Acompanhamento do procedimento',
    texto:
      'Definida a estratégia adequada, o caso poderá ser acompanhado na via administrativa ou judicial, conforme as particularidades da demanda e o escopo da contratação. Havendo reconhecimento do direito, eventuais valores retroativos serão apurados conforme a decisão e a legislação aplicável.',
  },
];

const FAQ_ITENS = [
  {
    pergunta: 'Quem tem direito ao BPC/LOAS?',
    resposta:
      'Pessoas com 65 anos ou mais e pessoas com deficiência de longo prazo, em ambos os casos com renda familiar dentro do limite legal e inscrição regular no CadÚnico. O preenchimento dos requisitos é avaliado individualmente.',
  },
  {
    pergunta: 'O BPC é igual a uma aposentadoria?',
    resposta:
      'Não. O BPC/LOAS é um benefício assistencial, não previdenciário: não exige contribuição prévia ao INSS e segue regras próprias, diferentes das aposentadorias.',
  },
  {
    pergunta: 'O Bolsa Família entra no cálculo da renda do BPC/LOAS?',
    resposta:
      'Atualmente, os valores recebidos pelo Bolsa Família são considerados no cálculo da renda familiar para o requerimento do BPC. Isso não impede, por si só, que uma família beneficiária solicite o BPC: é necessário verificar a composição familiar, os demais rendimentos e as exclusões previstas em lei.',
  },
  {
    pergunta: 'Fui negado por renda. Ainda posso tentar?',
    resposta:
      'O indeferimento administrativo não encerra a discussão. É possível recorrer na esfera administrativa ou buscar a via judicial, observados os prazos. A análise do caso indica qual caminho é cabível.',
  },
  {
    pergunta: 'Ter um diagnóstico já garante o BPC por deficiência?',
    resposta:
      'Não. A avaliação considera o impedimento de longo prazo em conjunto com barreiras enfrentadas, participação social e situação socioeconômica. O diagnóstico isolado não define o resultado; a análise é sempre individual.',
  },
  {
    pergunta: 'Meu BPC foi suspenso ou bloqueado. O que fazer?',
    resposta:
      'Benefícios já concedidos podem ser suspensos ou bloqueados em revisões de renda ou de cadastro. É possível regularizar a situação administrativamente ou, quando necessário, discutir o caso judicialmente. Cada situação exige análise individual.',
  },
  {
    pergunta: 'Preciso ir a Rio Branco para ser atendido?',
    resposta:
      'O atendimento presencial ocorre em Rio Branco/AC, mediante agendamento. Também há atendimento remoto, conforme a necessidade do caso e a disponibilidade de documentos.',
  },
  {
    pergunta: 'Quanto tempo leva o processo?',
    resposta:
      'Não há prazo definido. A duração varia conforme a via escolhida, a instrução do caso e a pauta do órgão julgador. Nenhuma estimativa pode ser apresentada como garantia.',
  },
];

export default function Home() {
  const schemaFAQ = gerarSchemaFAQ(FAQ_ITENS);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaFAQ) }}
      />
      {/* HERO */}
      <section className={styles.hero}>
        <div className={styles.heroBg} aria-hidden="true" />
        <div className={`container ${styles.heroGrid}`}>
          <div className={styles.heroContent}>
            <h1 className={styles.heroTitulo}>
              BPC/LOAS em <span className={styles.heroDestaque}>Rio Branco e no Acre</span>
            </h1>

            <p className={styles.heroSub}>
              Informações sobre o Benefício de Prestação Continuada para pessoas idosas e pessoas
              com deficiência, incluindo requisitos, renda familiar, CadÚnico, avaliação
              biopsicossocial e análise de indeferimentos pelo INSS.
            </p>

            <p className={styles.heroNota}>
              Márcio Jr. França Advocacia Jurídica — atuação administrativa e judicial em questões
              relacionadas ao BPC/LOAS no Acre. OAB/AC 2.882.
            </p>

            <div className={styles.heroCtas}>
              <TrackedLink
                href="#quero-direito"
                className="btn btn-dourado btn-lg"
                eventName="cta_bpc_direito"
                eventParams={{ area: 'bpc-loas', source: 'bpc-landing', cta: 'hero-direito' }}
              >
                Quero entender se posso ter direito
              </TrackedLink>
              <TrackedLink
                href="#bpc-negado"
                className="btn btn-outline-white btn-lg"
                eventName="cta_bpc_negado"
                eventParams={{ area: 'bpc-loas', source: 'bpc-landing', cta: 'hero-negado' }}
              >
                Meu BPC foi negado
              </TrackedLink>
            </div>

            <p className={styles.heroWhatsLink}>
              <span>Prefere falar pelo WhatsApp?</span>{' '}
              <TrackedLink
                href={WHATSAPP_GERAL}
                target="_blank"
                rel="noopener noreferrer"
                eventName="whatsapp_click"
                eventParams={{ area: 'bpc-loas', source: 'bpc-landing', cta: 'hero-whatsapp' }}
              >
                Falar pelo WhatsApp
              </TrackedLink>
            </p>

            <ul className={styles.badges}>
              <li>Atendimento no Acre</li>
              <li>BPC/LOAS</li>
              <li>OAB/AC 2.882</li>
            </ul>
          </div>
        </div>
      </section>

      {/* QUEM PODE PLEITEAR — pessoa que ainda pretende requerer */}
      <section className={`section ${styles.secDireito}`} id="quero-direito">
        <div className="container">
          <div className="section-header">
            <h2>Quem pode pleitear o BPC/LOAS</h2>
            <p>Dois grupos podem requerer o benefício, cada um com requisitos próprios.</p>
          </div>
          <div className={styles.cards}>
            {REQUISITOS.map((r) => (
              <article key={r.titulo} className={styles.card}>
                <h3>{r.titulo}</h3>
                <p>{r.texto}</p>
              </article>
            ))}
          </div>

          <div className={styles.notaBox}>
            <h3>O que costuma ser avaliado</h3>
            <ul className={styles.listaChecagem}>
              {AVALIACAO_GERAL.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="aviso-legal">
              Cada requisito depende de análise individual, com base nos documentos e na situação
              concreta de cada família.
            </p>
          </div>
        </div>
      </section>

      {/* BPC NÃO É APOSENTADORIA */}
      <section className={`section section-alt ${styles.secNaoAposentadoria}`}>
        <div className="container">
          <div className={`${styles.card} ${styles.notaCentral}`}>
            <h2>BPC não é aposentadoria</h2>
            <p>
              O BPC/LOAS é um benefício assistencial, não previdenciário. Ele não exige
              contribuição prévia ao INSS, não é aposentadoria e possui regras próprias — que não
              se confundem automaticamente com as dos benefícios previdenciários.
            </p>
          </div>
        </div>
      </section>

      {/* BPC PARA PESSOA COM DEFICIÊNCIA */}
      <section className={`section ${styles.secDeficiencia}`}>
        <div className="container">
          <div className="section-header">
            <h2>BPC para pessoa com deficiência</h2>
          </div>
          <div className={styles.card}>
            <p>
              A análise não se limita ao diagnóstico. Ela considera o impedimento de longo prazo
              em conjunto com as barreiras enfrentadas, a participação social e a situação
              socioeconômica da pessoa e da família, a partir da avaliação biopsicossocial
              realizada pelo INSS.
            </p>
            <p>
              Um diagnóstico isolado não garante o benefício: o que se avalia são as repercussões
              concretas do impedimento na vida da pessoa, somadas ao requisito de renda familiar.
              Cada caso é analisado individualmente.
            </p>
          </div>
        </div>
      </section>

      {/* BPC NEGADO / SUSPENSO / BLOQUEADO */}
      <section className={`section section-alt ${styles.secDores}`} id="bpc-negado">
        <div className="container">
          <div className="section-header">
            <h2>Seu BPC foi negado, suspenso ou bloqueado?</h2>
            <p>Motivos frequentes analisados pelo escritório, e o que pode ser feito em cada um.</p>
          </div>
          <div className={styles.cards}>
            {MOTIVOS_NEGATIVA.map((d) => (
              <article key={d.titulo} className={styles.card}>
                <h3>{d.titulo}</h3>
                <p>{d.texto}</p>
              </article>
            ))}
          </div>
          <p className="aviso-legal">
            Indeferimentos, suspensões e bloqueios podem exigir análise administrativa ou judicial
            individualizada. Não há garantia de resultado em nenhuma via.
          </p>
          <p style={{ marginTop: '1rem' }}>
            <Link href="/blog/bpc-loas-negado-o-que-fazer">
              Leia também: BPC/LOAS negado — o que fazer
            </Link>
          </p>
          <div className={styles.heroCtas} style={{ marginTop: '1.25rem' }}>
            <TrackedLink
              href={WHATSAPP_NEGADO}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp"
              eventName="whatsapp_click"
              eventParams={{ area: 'bpc-loas', source: 'bpc-landing', cta: 'bpc-negado-whatsapp' }}
            >
              Falar sobre meu caso no WhatsApp
            </TrackedLink>
            <a href="#formulario" className="btn btn-outline">
              Enviar meu caso para análise
            </a>
          </div>
        </div>
      </section>

      {/* BOLSA FAMÍLIA E RENDA NO BPC */}
      <section className={`section ${styles.secBolsaFamilia}`}>
        <div className="container">
          <div className="section-header">
            <h2>Bolsa Família e renda no BPC</h2>
          </div>
          <div className={styles.card}>
            <p>
              Atualmente, os valores recebidos pelo Bolsa Família são considerados no cálculo da
              renda familiar para o requerimento do BPC. Isso não impede, por si só, que uma família
              beneficiária do Bolsa Família solicite o benefício.
            </p>
            <p>
              A análise deve considerar a composição do grupo familiar, os demais rendimentos e as
              exclusões previstas em lei. Por isso, a renda utilizada pelo INSS e os dados do
              CadÚnico devem ser conferidos no caso concreto.
            </p>
            <p className="aviso-legal">
              Esta seção é informativa e não representa garantia de concessão ou de reversão de
              indeferimento em nenhum caso.
            </p>
          </div>
        </div>
      </section>

      {/* CENTRAL BPC */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-header">
            <div className="section-badge">Central BPC/LOAS</div>
            <h2>Encontre informações pela sua situação</h2>
            <p>Em vez de uma resposta genérica, escolha o ponto que mais se aproxima da sua dúvida.</p>
          </div>
          <div className={styles.cards}>
            <article className={styles.card}>
              <h3>BPC e autismo (TEA)</h3>
              <p>Entenda como o TEA é considerado e quais outros requisitos precisam ser analisados.</p>
              <Link href="/blog/bpc-autismo-tea">Entender BPC e TEA →</Link>
            </article>
            <article className={styles.card}>
              <h3>Negado por renda</h3>
              <p>Veja o que conferir no grupo familiar e nos rendimentos utilizados pelo INSS.</p>
              <Link href="/blog/bpc-negado-por-renda">Entender a negativa por renda →</Link>
            </article>
            <article className={styles.card}>
              <h3>Renda familiar</h3>
              <p>Entenda quem pode integrar o cálculo e por que CadÚnico e BPC possuem regras próprias.</p>
              <Link href="/blog/renda-familiar-bpc">Entender o cálculo da renda →</Link>
            </article>
            <article className={styles.card}>
              <h3>Pessoa idosa</h3>
              <p>Veja os requisitos do BPC para quem tem 65 anos ou mais.</p>
              <Link href="/blog/bpc-idoso-65-anos">Entender o BPC para idoso →</Link>
            </article>
            <article className={styles.card}>
              <h3>Avaliação da deficiência</h3>
              <p>Entenda a perícia, a avaliação social e por que o diagnóstico não é analisado isoladamente.</p>
              <Link href="/blog/pericia-avaliacao-social-bpc">Entender a avaliação →</Link>
            </article>
            <article className={styles.card}>
              <h3>Suspenso ou bloqueado</h3>
              <p>Veja o que deve ser conferido quando um benefício em manutenção é afetado.</p>
              <Link href="/blog/bpc-suspenso-bloqueado">Entender suspensão ou bloqueio →</Link>
            </article>
          </div>
          <div style={{ textAlign: 'center', marginTop: '1.5rem' }}>
            <Link href="/blog" className="btn btn-outline">Ver Central BPC/LOAS</Link>
          </div>
        </div>
      </section>

      {/* ENTENDA SUA SITUAÇÃO */}
      <section className="section" id="entenda-sua-situacao">
        <div className="container">
          <div className="section-header">
            <div className="section-badge">Orientação inicial</div>
            <h2>Entenda sua situação</h2>
            <p>Identifique o ponto que merece ser analisado primeiro, sem respostas automáticas sobre concessão do benefício.</p>
          </div>
          <SituationGuide />
        </div>
      </section>

      {/* COMO FUNCIONA */}
      <section className={`section section-alt ${styles.secPassos}`} id="como-funciona">
        <div className="container">
          <div className="section-header">
            <h2>Como funciona o atendimento</h2>
            <p>Três etapas, com explicação do que é possível em cada uma.</p>
          </div>
          <ol className={styles.passos}>
            {PASSOS.map((p) => (
              <li key={p.numero} className={styles.passo}>
                <span className={styles.passoNum}>{p.numero}</span>
                <div>
                  <h3>{p.titulo}</h3>
                  <p>{p.texto}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="aviso-legal">
            Não há promessa de resultado nem de valores. Os atrasados, quando devidos, são apurados
            conforme a decisão e a legislação aplicável.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className={`section ${styles.secFaq}`} id="duvidas">
        <div className="container">
          <div className="section-header">
            <h2>Perguntas frequentes</h2>
          </div>
          <FAQ itens={FAQ_ITENS} />
        </div>
      </section>

      {/* FORMULÁRIO */}
      <section className={`section section-alt ${styles.secForm}`} id="formulario">
        <div className="container">
          <div className="section-header">
            <h2>Envie seu caso para análise</h2>
            <p>
              Informe seu nome, WhatsApp e a sua situação. O contato segue pelo WhatsApp oficial do
              escritório.
            </p>
          </div>
          <LeadForm />
          <p className="aviso-legal">
            {SITE_CONFIG.avisoLegal} Não envie senhas, códigos de acesso ou documentos sensíveis no
            primeiro contato.
          </p>
        </div>
      </section>

    </>
  );
}
