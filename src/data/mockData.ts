export const features = [
  {
    id: 1,
    title: 'Vidéos récompensées',
    description: 'Regardez des publicités courtes et remplissez votre jauge chaque jour.',
    image: 'https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=800&q=80',
    color: '#007BFF',
  },
  {
    id: 2,
    title: 'Mur de sondages',
    description: 'Répondez à des sondages et accélérez votre progression vers le ticket.',
    image: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=800&q=80',
    color: '#7B1FA2',
  },
  {
    id: 3,
    title: 'Ticket hebdomadaire',
    description: 'À 100 %, un ticket de participation est généré automatiquement.',
    image: 'https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?w=800&q=80',
    color: '#40E0D0',
  },
  {
    id: 4,
    title: 'Tirage sécurisé',
    description: 'Tirage au sort cryptographiquement sûr chaque semaine. 100 % équitable.',
    image: 'https://images.unsplash.com/photo-1556745757-8d76bdb6984b?w=800&q=80',
    color: '#00C9FF',
  },
];

export const steps = [
  {
    num: '01',
    title: 'Inscrivez-vous',
    text: 'Email, Apple ou Google. Vérification OTP par SMS pour sécuriser votre compte.',
  },
  {
    num: '02',
    title: 'Remplissez la jauge',
    text: 'Vidéos AdMob et sondages validés côté serveur. Progression transparente.',
  },
  {
    num: '03',
    title: 'Obtenez votre ticket',
    text: 'Jauge à 100 % : ticket de participation hebdomadaire généré automatiquement.',
  },
  {
    num: '04',
    title: 'Tentez votre chance',
    text: 'Tirage automatique chaque semaine. Les gagnants sont notifiés instantanément.',
  },
];

export const tickets = [
  { id: 'TK-4821', week: 'Semaine 47', status: 'En lice', date: '18 nov. 2026' },
  { id: 'TK-4755', week: 'Semaine 46', status: 'Non gagnant', date: '11 nov. 2026' },
  { id: 'TK-4690', week: 'Semaine 45', status: 'Non gagnant', date: '04 nov. 2026' },
];

export const stats = [
  { label: 'Utilisateurs actifs', value: '48K+', suffix: '' },
  { label: 'Tickets distribués', value: '120K', suffix: '+' },
  { label: 'Gains versés', value: '85', suffix: 'K€' },
  { label: 'Gratuit', value: '100', suffix: '%' },
];

export const navLinks = [
  { href: '#accueil', label: 'Accueil' },
  { href: '#fonctionnalites', label: 'Fonctionnalités' },
  { href: '#comment', label: 'Comment ça marche' },
  { href: '#jauge', label: 'Ma jauge' },
  { href: '#tirage', label: 'Tirage' },
];
