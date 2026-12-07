export interface PredefinedMusicTrack {
  id: string;
  title: string;
  composer: string;
  mood: string;
  audioUrl: string;
  licenseNote: string;
}

/**
 * Royalty-free / public-domain curated tracks + SoundHelix / Wikimedia Commons MP3 options.
 * Administrators can also upload their own licensed MP3 or provide a custom audio URL.
 */
export const PREDEFINED_MUSIC_TRACKS: PredefinedMusicTrack[] = [
  {
    id: 'clair-de-lune',
    title: 'Clair de Lune (Piano)',
    composer: 'Claude Debussy',
    mood: 'Romantic & Classical',
    audioUrl:
      'https://upload.wikimedia.org/wikipedia/commons/b/be/Claude_Debussy_-_Clair_de_lune_%28Suite_bergamasque%29.ogg',
    licenseNote: 'Public domain recording via Wikimedia Commons',
  },
  {
    id: 'canon-in-d',
    title: 'Canon in D Major',
    composer: 'Johann Pachelbel',
    mood: 'Timeless Ceremony',
    audioUrl:
      'https://upload.wikimedia.org/wikipedia/commons/6/62/Pachelbel%27s_Canon_in_D.ogg',
    licenseNote: 'Public domain / CC-BY recording via Wikimedia Commons',
  },
  {
    id: 'ave-maria-instrumental',
    title: 'Morning Prelude Instrumental',
    composer: 'Classical Strings',
    mood: 'Gentle & Uplifting',
    audioUrl:
      'https://upload.wikimedia.org/wikipedia/commons/3/3e/Mendelssohn_-_Wedding_March.ogg',
    licenseNote: 'Public domain recording via Wikimedia Commons',
  },
];
