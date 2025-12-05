import { Category, User, VoteHistory } from './types';

export const CURRENT_USER: User = {
  name: "Alexandre Costa",
  avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuD5rapsXRnSlCbNEQNa2-bgKnYsTxESSt4QOL0GttQ48-hSRMgKA4w18amFNpkHj6gDPlcrA-G24wvrnIwkyjhALtMqRms1NypXPlGw_uL22KblMT6717CdPhK62FKW-TV0C_mnuhgkAAdOlzTssKClkMIFpAnwB1P0bHWXJW8aTbIevI0JYiG8wZgasL63bRa1Hw4jdqBNH1yy_8IF3SC9CAjb5uDPn08jZX0hLtMhhAf4z0hLgunMc9TLwpmF-6i2HFggYThTSsQ",
  points: 1250,
  email: "alexandre@example.com"
};

export const CATEGORIES: Category[] = [
  {
    id: "melhor-ator",
    title: "Melhor Ator",
    status: "OPEN",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAfSS6G9R0im0YUtf1hQiVl2j985q2PXJl-zxHlBgIyyGQX4YA33NJY0sKjCZsdtM1hTm86ypUA-H_6A92Fz1u7IR2xoGNIIN6vOZ_Q5gm80he7ZX0q0vQzN69ErcXKCf8pix6n6ugL7_2-276kIkt-CjCUjMZvGnz2r80Oy7e5AzVCf8fiYCS4jBIMGPI_OSxLBx9sauOVoZFe3yNr8qOTWCklx2YDOlGfnV496VB5SN76dpvmF2mqAIqPYkVtybc9fSYSr3XP49U",
    candidates: [
      { id: "lazaro", name: "Lázaro Ramos", image: "https://picsum.photos/200/200?random=1", votePercentage: 45 },
      { id: "selton", name: "Selton Mello", image: "https://picsum.photos/200/200?random=2", votePercentage: 35 },
      { id: "wagner", name: "Wagner Moura", image: "https://picsum.photos/200/200?random=3", votePercentage: 20 },
    ],
    totalVotes: "1,2M"
  },
  {
    id: "melhor-atriz",
    title: "Melhor Atriz",
    status: "OPEN",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuA96nOvLlhIlFz33skHHnh4Ybcdx3JRyNn2jj3NfnjvKwTsxo7tiHfK4eYPEoe5Smp53UTWTJEtAOh1Wb38FLXA4WAFtDrCUelwFQiyK70DflaF3FcoCog9JG9OvknJze70j9-ZlmgA7Ij8Qz53FO6ESGWaqg8BUFQGdv0jRzI-5Ptw_5u--wny3mkgcP6Ugus9VsPjoG9w1Wd5O2iTGZQJ4osJUGqXG1PE16pI9gmNft27rGkYvDzvcNmGNKdycV5x4sdI2niM1Go",
    candidates: [
        { id: "tais", name: "Taís Araújo", image: "https://picsum.photos/200/200?random=4", votePercentage: 45 },
        { id: "fernanda", name: "Fernanda Montenegro", image: "https://picsum.photos/200/200?random=5", votePercentage: 30 },
        { id: "alice", name: "Alice Braga", image: "https://picsum.photos/200/200?random=6", votePercentage: 25 },
    ],
    totalVotes: "1,8M"
  },
  {
    id: "melhor-filme",
    title: "Melhor Filme",
    status: "OPEN",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCGw3xy9__BkmnqESWU13oZk6eVvM50ok7i51481YQYyQE9H6Bw1oDh70EywSa3iBEJSZZSWi2rrfj-p2FxebRaCIxvLuZMdMKgUD_8OGR2ROQF2D2nmyQcdDExqmf2s9ZxrVqi0iHBCXyEjTgZhhEKyirfYuSkiI5nY3hG6LDq-T7og437YRwGcBrDG6adcOkYOj5LpRgh1dHZpIXJI5ef5WZnqSjlzL9gAV93A0FfHfoc1kzpIiZ1iXfcd6ADqrZ3ZhJmg-jWaZQ",
    candidates: [
        { id: "bacurau", name: "Bacurau", image: "https://picsum.photos/200/200?random=7", votePercentage: 55 },
        { id: "cidade", name: "Cidade de Deus", image: "https://picsum.photos/200/200?random=8", votePercentage: 35 },
        { id: "auto", name: "O Auto da Compadecida", image: "https://picsum.photos/200/200?random=9", votePercentage: 10 },
    ],
    totalVotes: "850K"
  },
  {
    id: "musica-do-ano",
    title: "Música do Ano",
    status: "CLOSED", 
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCsMCZBiVooE1_TS3I3wWQitDT9RHksMegr1OCyhbMD8TFeYQoTX2xFoIyFkW5UEOOf_e4aWiwLVhbciVNbio3DguUa5DDXJ5GaRMRDT-nWNeu5_gyaOR8pKuYuFDE-IxPv8GcvGlwEtIS-6smyQDskJOu1PafwS_JE_S6vUmwSYUAERa0V7S6XeryPNpbMWMXpAWPqInquDKH-uqu_CifBUORLntC2ORUmOMJUJ5eyuYsYse-9p6opCuQo9wqswgtySh4Stb_NLy8",
    candidates: [
      { 
        id: "escrito", 
        name: "'Escrito nas Estrelas' - Lauana Prado", 
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBfVnMlZdikeBvjS8GP_eunJvFK6qqxWyJ5LT0SHOQhLppsUUkGQ9UwjwZ9dI-IFq9kSo5kXkmhdf4q_RQHvawwLFkYE7vpWkPHDoNPIr39X_xinJcINHDRTYiKuXfst_fIpE6XQ2Wo4qNYt7bfE-G4c1UsE4ezSFkuttSD40KtqHkMjnBBGK7Zt-WZcUJI8irri9UQegZQ2zz1DuydgmgVregucN13LJ2ng2qCyJ2KuY4fjzP43O5RSH_NQNqCqqA8_4h5cWSFjTo",
        odds: 2.5
      },
      { 
        id: "nosso-quadro", 
        name: "'Nosso Quadro' - Ana Castela", 
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCoAbXwoOImmXAOtiyHKq0MXChZ_GvrLVA2EIYh8biPzYdqiI7Xj9coAc2X5lsaex_KyoAtYz6FwI2fTXvpEWxW3NUAtdrxm4m07Nku7zxvqH6NK9aIR0SXRrzsROT6sq_ol-pPITvLCZjJSlQZ6Uh0jc6Wn2SZHlz6oIsbG9DiCDsfWgqbboqCzpIRSeqwwvGeHBooG1yP8Qf5rUtF3QF3tOpjUfUS2NJHSnFkH1tZ6wkh-zZPTiwdT89H37QHXGE5AtODcnl145c",
        odds: 1.8
      },
      { 
        id: "chico", 
        name: "'Chico' - Luísa Sonza", 
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuB6E8Q6qedonmbX4AOVGobRttYGRaImqVYfRgy_PX4yMSznfmrjPustaSMwLltR16EYDmnwr-m1wkNIEwmG_N2iVchJod0u8JEENqefDCzuTssp-FfoupNxy6OXGKfcll1Ob4J3Nj_pQYwazk0h-mls2WmFWzPbf7O1o7i7XcMzDT8qp4gmFgxj81C8JhP2EOxTIT7DWsIbSJzqr8YVrUfuoYycLRVCBqefoH9LK8G5HxXoafTDH61knYaxDVsjPkODaCQlHAdpcd0",
        odds: 4.0
      },
    ],
    totalVotes: "2,5M"
  },
];

export const VOTE_HISTORY: VoteHistory[] = [
  { id: "1", category: "Melhor Ator", candidate: "João da Silva", points: 150, date: "10/11/2023", status: "CONFIRMED" },
  { id: "2", category: "Melhor Atriz", candidate: "Maria Oliveira", points: 100, date: "10/11/2023", status: "CONFIRMED" },
  { id: "3", category: "Melhor Filme", candidate: "A Grande Aventura", points: 200, date: "09/11/2023", status: "PENDING" },
  { id: "4", category: "Melhor Cantor", candidate: "Carlos Pereira", points: 50, date: "08/11/2023", status: "CONFIRMED" },
  { id: "5", category: "Melhor Cantora", candidate: "Ana Souza", points: 120, date: "07/11/2023", status: "LOST" },
];