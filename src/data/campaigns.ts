import cardAfricaDoSul from "@/assets/africa-do-sul/card-cover.webp";
import cardPortugal from "@/assets/portugal/card-cover.jpg";
import cardLideres from "@/assets/lideres/hero-bg.webp";

export interface Campaign {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  date: string;
  badge?: string;
  published?: boolean;
  imagePosition?: string;
}

import heroTurkiye from "@/assets/padre-leudo/hero-turkiye.webp";
import cardMexico from "@/assets/mexico-padre-leudo/card-cover.webp";
import cardMexicoAntonioMaria from "@/assets/mexico-padre-antonio-maria/card-cover.jpeg.asset.json";
import cardLesteEuropeu from "@/assets/leste-europeu/hero.webp";
import cardMarrocos from "@/assets/marrocos/hero.jpg";
import cardJmjSeul from "@/assets/jmj-seul/jmj-card-cover.jpg.asset.json";
import cardGrecia from "@/assets/grecia/hero-santorini.jpg";
import cardAurora from "@/assets/aurora-boreal/hero-aurora.jpg";
import cardTurquiaCapadocia from "@/assets/turquia/capadocia.jpg.asset.json";
import cardPastorMorelli from "@/assets/pastor-morelli/morelli-1.jpeg.asset.json";
import cardPastorRozenio from "@/assets/pastor-rozenio/rozenio-efeso.jpeg.asset.json";
import cardBlackFriday from "@/assets/black-friday/amalfi.jpg";

export const campaigns: Campaign[] = [
  {
    id: "black-friday",
    slug: "/black-friday",
    title: "Black Friday",
    subtitle: "RENOVA TURISMO APRESENTA",
    description:
      "A Maior Black Friday da história da Renova Turismo: 15 roteiros com condições exclusivas para você planejar sua próxima viagem.",
    image: cardBlackFriday,
    date: "16 a 27 de Novembro de 2026",
    badge: "Black Friday",
    published: false,
  },
  {
    id: "mexico-padre-antonio-maria",
    slug: "/mexico-padre-antonio-maria",
    title: "México — Padre Antônio Maria",
    subtitle: "Uma peregrinação exclusiva",
    description:
      "Peregrinação exclusiva pelo México ao lado do Padre Antônio Maria, visitando o Santuário de Nossa Senhora de Guadalupe e os principais locais da fé católica mexicana.",
    image: cardMexicoAntonioMaria.url,
    date: "Datas sob consulta",
    badge: "Peregrinação",
    published: true,
  },
  {
    id: "mexico-padre-leudo",
    slug: "/mexico-padre-leudo",
    title: "México — Pe. Leudo Santos",
    subtitle: "de Manaus para o Mundo",
    description:
      "Peregrinação pelo México visitando o Santuário de Nossa Senhora de Guadalupe e os principais locais da fé católica mexicana.",
    image: cardMexico,
    date: "Datas sob consulta",
    badge: "Peregrinação",
    published: true,
  },
  {
    id: "turquia-padre-leudo",
    slug: "/turquia-padre-leudo",
    title: "Turquia — Pe. Leudo Santos",
    subtitle: "de Manaus para o Mundo",
    description:
      "11 dias de peregrinação pelas terras bíblicas da Turquia, visitando igrejas do Apocalipse, a Casa da Virgem Maria e locais sagrados da fé cristã.",
    image: heroTurkiye,
    date: "06 a 17 de Setembro de 2027",
    badge: "Peregrinação",
    published: true,
  },
  {
    id: "turquia",
    slug: "/turquia",
    title: "Turquia",
    subtitle: "Renova Turismo apresenta",
    description:
      "Uma jornada explorando alguns dos cenários mais marcantes da Turquia, com cidades históricas, paisagens icônicas e experiências culturais inesquecíveis.",
    image: cardTurquiaCapadocia.url,
    date: "Outubro de 2026 e 2027",
    badge: "Experiência",
    published: true,
  },
  {
    id: "africa-do-sul",
    slug: "/africa-do-sul",
    title: "África do Sul",
    subtitle: "RENOVA TURISMO APRESENTA",
    description:
      "Explore a beleza selvagem e a cultura vibrante da África do Sul em uma jornada inesquecível.",
    image: cardAfricaDoSul,
    date: "Setembro de 2026, 2027 e 2028",
    badge: "Experiência",
    published: true,
  },
  {
    id: "africa-do-sul-2",
    slug: "/africa-do-sul-2",
    title: "África do Sul 2",
    subtitle: "RENOVA TURISMO APRESENTA",
    description:
      "Explore a beleza selvagem e a cultura vibrante da África do Sul em uma jornada inesquecível.",
    image: cardAfricaDoSul,
    date: "Setembro de 2026, 2027 e 2028",
    badge: "Experiência",
    published: true,
  },
  {
    id: "portugal",
    slug: "/portugal",
    title: "Portugal",
    subtitle: "RENOVA TURISMO APRESENTA",
    description:
      "Uma peregrinação a Portugal é um mergulho profundo na devoção mariana, onde o silêncio do Santuário de Fátima convida à conversão e à oração pela paz mundial.",
    image: cardPortugal,
    date: "Outubro de 2026",
    badge: "Peregrinação",
    published: true,
  },
  {
    id: "leste-europeu",
    slug: "/leste-europeu",
    title: "Leste Europeu",
    subtitle: "RENOVA TURISMO APRESENTA",
    description:
      "Uma jornada cultural pelas capitais imperiais e cidades históricas do Leste Europeu, com castelos, catedrais e paisagens encantadoras.",
    image: cardLesteEuropeu,
    date: "Agosto de 2026 e 2027",
    badge: "Experiência",
    published: true,
  },
  {
    id: "marrocos",
    slug: "/marrocos",
    title: "Marrocos",
    subtitle: "RENOVA TURISMO APRESENTA",
    description:
      "Uma imersão por cidades imperiais, medinas vibrantes, montanhas do Atlas e a magia do deserto do Saara.",
    image: cardMarrocos,
    date: "17 a 26 de Novembro de 2026",
    badge: "Experiência",
    published: true,
  },
  {
    id: "jmj-seul-2027",
    slug: "/jmj-seul-2027",
    title: "JMJ Seul 2027",
    subtitle: "JORNADA MUNDIAL DA JUVENTUDE",
    description:
      "Viva a Jornada Mundial da Juventude em Seul, na Coreia do Sul, ao lado do Papa e de milhões de jovens católicos do mundo todo.",
    image: cardJmjSeul.url,
    date: "31 de julho até 11 Agosto de 2027",
    badge: "JMJ",
    published: true,
  },
  {
    id: "grecia",
    slug: "/grecia",
    title: "Grécia",
    subtitle: "RENOVA TURISMO APRESENTA",
    description:
      "Uma jornada entre deuses, ilhas e o azul mais profundo do Mediterrâneo — do esplendor de Atenas à magia das Cíclades.",
    image: cardGrecia,
    date: "Datas sob consulta",
    badge: "Experiência",
    published: true,
  },
  {
    id: "aurora-boreal",
    slug: "/aurora-boreal",
    title: "Aurora Boreal",
    subtitle: "RENOVA TURISMO APRESENTA",
    description:
      "Dos canais de Copenhague ao espetáculo da aurora boreal em Tromsø — uma jornada extraordinária pelo extremo norte da Europa, com Oslo, cultura Sami e Estocolmo.",
    image: cardAurora,
    date: "22 de Fevereiro a 05 de Março de 2027",
    badge: "Experiência",
    published: true,
  },
  {
    id: "lideres",
    slug: "/lideres-catolicos",
    title: "Líderes Católicos",
    subtitle: "PADRES E LÍDERES",
    description:
      "Leve sua comunidade para uma jornada espiritual na Terra Santa com segurança, tradição e confiança. Pacote 100% completo para líderes católicos.",
    image: cardLideres,
    date: "Datas sob consulta",
    badge: "Líderes",
    published: true,
  },
  {
    id: "lideres-evangelicos",
    slug: "/lideres-evangelicos",
    title: "Líderes Evangélicos",
    subtitle: "PASTORES E LÍDERES",
    description:
      "Conduza sua igreja em uma peregrinação transformadora pela Terra Santa, com roteiro completo e suporte total para líderes evangélicos.",
    image: cardLideres,
    date: "Datas sob consulta",
    badge: "Líderes",
    published: true,
  },
  {
    id: "pastor-morelli",
    slug: "/pastor-morelli",
    title: "Pastor Morelli",
    subtitle: "CARAVANAS BÍBLICAS",
    description:
      "Viaje com o Pastor Morelli para Turquia e 7 Igrejas, Israel ou Egito e Jordânia — caravanas bíblicas com a organização da Renova Turismo.",
    image: cardPastorMorelli.url,
    date: "Datas sob consulta",
    badge: "Líderes",
    published: true,
  },
  {
    id: "pastor-rozenio",
    slug: "/pastor-rozenio",
    title: "Pastor Rozenio",
    subtitle: "CARAVANAS BÍBLICAS",
    description:
      "Viaje com o Pastor Rozenio para Turquia e 7 Igrejas, Israel ou Egito e Jordânia — caravanas bíblicas com a organização da Renova Turismo.",
    image: cardPastorRozenio.url,
    imagePosition: "center 50%",
    date: "Datas sob consulta",
    badge: "Líderes",
    published: true,
  },
];
