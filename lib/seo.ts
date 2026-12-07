import type { Metadata } from 'next';
import { SITE_CONFIG } from './data';

// =====================================================
// SEO UTILITIES - Metadata + Schema.org
// =====================================================

const FIRM_NAME = 'Márcio Jr. França Advocacia Jurídica';
const DEFAULT_OG_IMAGE = 'https://bpc.marciofranca.adv.br/images/dr-marcio-jr-franca-hero-banner.jpg';

type MetadataParams = {
  titulo: string;
  descricao?: string;
  slug?: string;
  palavrasChave?: string[];
  noIndex?: boolean;
  tipo?: 'website' | 'article';
  imagem?: string;
};

export function gerarMetadata({
  titulo,
  descricao,
  slug = '',
  palavrasChave = [],
  noIndex = false,
  tipo = 'website',
  imagem,
}: MetadataParams): Metadata {
  const tituloCompleto = `${titulo} | ${FIRM_NAME}`;
  const descricaoFinal = descricao || SITE_CONFIG.descricao;
  const url = `https://bpc.marciofranca.adv.br/${slug}`;
  const resolvedImage = imagem
    ? (imagem.startsWith('http') ? imagem : `https://bpc.marciofranca.adv.br${imagem}`)
    : DEFAULT_OG_IMAGE;

  return {
    metadataBase: new URL('https://bpc.marciofranca.adv.br'),
    title: titulo,
    description: descricaoFinal,
    keywords: [
      ...palavrasChave,
      'advogado Rio Branco',
      'advogado Acre',
      SITE_CONFIG.oab,
    ],
    authors: [{ name: SITE_CONFIG.nomeAdvogado }],
    robots: noIndex ? { index: false, follow: true } : { index: true, follow: true },
    openGraph: {
      title: tituloCompleto,
      description: descricaoFinal,
      url,
      siteName: FIRM_NAME,
      locale: 'pt_BR',
      type: tipo,
      images: [{ url: resolvedImage, width: 1200, height: 630, alt: tituloCompleto }],
    },
    twitter: {
      card: 'summary_large_image',
      title: tituloCompleto,
      description: descricaoFinal,
      images: [resolvedImage],
    },
    alternates: {
      canonical: url,
    },
  };
}

// Schema.org - LegalService + Attorney + LocalBusiness
export function gerarSchemaEscritorio() {
  return {
    '@context': 'https://schema.org',
    '@type': ['LegalService', 'Attorney', 'LocalBusiness'],
    name: FIRM_NAME,
    description: SITE_CONFIG.descricao,
    url: 'https://bpc.marciofranca.adv.br',
    image: DEFAULT_OG_IMAGE,
    telephone: SITE_CONFIG.telefone,
    email: SITE_CONFIG.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: SITE_CONFIG.endereco,
      addressLocality: SITE_CONFIG.cidade,
      addressRegion: SITE_CONFIG.estado,
      addressCountry: SITE_CONFIG.pais,
      postalCode: '69905-076',
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday'],
        opens: '08:00',
        closes: '18:00',
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Tuesday', 'Thursday'],
        opens: '08:00',
        closes: '17:00',
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Wednesday', 'Friday'],
        opens: '09:00',
        closes: '17:00',
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Saturday'],
        opens: '09:00',
        closes: '14:00',
      },
    ],
    areaServed: {
      '@type': 'City',
      name: 'Rio Branco',
      containedInPlace: { '@type': 'State', name: 'Acre' },
    },
    founder: {
      '@type': 'Person',
      name: SITE_CONFIG.nomeAdvogado,
      jobTitle: 'Advogado',
      identifier: SITE_CONFIG.oab,
    },
    sameAs: [
      'https://www.marciofranca.adv.br/',
      SITE_CONFIG.instagram,
      'https://x.com/franca4dv',
      SITE_CONFIG.facebook,
      SITE_CONFIG.linkedin,
    ].filter(Boolean),
    knowsAbout: ['BPC/LOAS', 'Benefício de Prestação Continuada', 'Direito Assistencial'],
  };
}

// Schema.org - Article
export function gerarSchemaArtigo(artigo: {
  titulo: string;
  resumo: string;
  slug: string;
  criadoEm: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: artigo.titulo,
    description: artigo.resumo,
    author: {
      '@type': 'Person',
      name: SITE_CONFIG.nomeAdvogado,
      identifier: SITE_CONFIG.oab,
    },
    publisher: {
      '@type': 'Organization',
      name: FIRM_NAME,
    },
    datePublished: artigo.criadoEm,
    url: `https://bpc.marciofranca.adv.br/blog/${artigo.slug}`,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `https://bpc.marciofranca.adv.br/blog/${artigo.slug}`,
    },
  };
}

// Schema.org - FAQPage
export function gerarSchemaFAQ(faq: { pergunta: string; resposta: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.map((item) => ({
      '@type': 'Question',
      name: item.pergunta,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.resposta,
      },
    })),
  };
}
