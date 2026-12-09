import type { ImageKey } from './assets';

// Event categories are provisional and configurable pending client confirmation.
export interface EventService {
  id: string;
  title: string;
  summary: string;
  image: ImageKey;
}

export const eventServices: EventService[] = [
  { id: 'weddings', title: 'Weddings', summary: 'A coffee and matcha bar for your special day.', image: 'eventGuestsMatcha' },
  { id: 'private', title: 'Private Celebrations', summary: 'Birthdays, anniversaries and intimate gatherings.', image: 'icedTrio' },
  { id: 'gatherings', title: 'Gatherings', summary: 'Community meetups and social events.', image: 'signWithLove' },
  { id: 'brand', title: 'Brand Events', summary: 'Drink experiences for activations and launches.', image: 'heroStaffTray' },
];
