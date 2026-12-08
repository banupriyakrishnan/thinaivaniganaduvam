/**
 * The five Sangam landscapes (Aintinai / ஐந்திணை).
 */
export type LandscapeId = 'kurinji' | 'mullai' | 'marutham' | 'neithal' | 'paalai';

export interface Landscape {
  id: LandscapeId;
  name: string;
  tamilName: string;
  terrain: string;
  tamilTerrain: string;
  /** Accent colour used for badges, glows and illustrations */
  color: string;
  description: string;
}

export const LANDSCAPES: Landscape[] = [
  {
    id: 'kurinji',
    name: 'Kurinji',
    tamilName: 'குறிஞ்சி',
    terrain: 'Mountains',
    tamilTerrain: 'மலையும் மலை சார்ந்த இடமும்',
    color: '#6A8CAF',
    description: 'Wild honey, pepper, cardamom and coffee from the misty hills.',
  },
  {
    id: 'mullai',
    name: 'Mullai',
    tamilName: 'முல்லை',
    terrain: 'Forests',
    tamilTerrain: 'காடும் காடு சார்ந்த இடமும்',
    color: '#3E7B4F',
    description: 'Ancient millets and pure A2 ghee from pastoral forest lands.',
  },
  {
    id: 'marutham',
    name: 'Marutham',
    tamilName: 'மருதம்',
    terrain: 'Farmlands',
    tamilTerrain: 'வயலும் வயல் சார்ந்த இடமும்',
    color: '#9BAE3C',
    description: 'Heritage rice, marachekku oil and turmeric from the river plains.',
  },
  {
    id: 'neithal',
    name: 'Neithal',
    tamilName: 'நெய்தல்',
    terrain: 'Coast',
    tamilTerrain: 'கடலும் கடல் சார்ந்த இடமும்',
    color: '#2A7FA6',
    description: 'Sun-dried sea salt, coconut oil and coastal delicacies.',
  },
  {
    id: 'paalai',
    name: 'Paalai',
    tamilName: 'பாலை',
    terrain: 'Dry lands',
    tamilTerrain: 'மணலும் மணல் சார்ந்த இடமும்',
    color: '#C97B3A',
    description: 'Palm jaggery, palm candy and healing herbs of the arid land.',
  },
];

/** Pseudo-landscape used for the gift box category */
export const GIFT_META = {
  id: 'gift' as const,
  name: 'Gift Box',
  tamilName: 'பரிசுப் பெட்டி',
  color: '#D4A017',
};

export function getLandscape(id: LandscapeId | 'gift') {
  if (id === 'gift') return GIFT_META;
  return LANDSCAPES.find((l) => l.id === id) ?? GIFT_META;
}
