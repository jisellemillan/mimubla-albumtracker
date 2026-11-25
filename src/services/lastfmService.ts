const API_KEY = import.meta.env.VITE_LASTFM_API_KEY;
const BASE_URL = 'https://ws.audioscrobbler.com/2.0/';

// 1. Buscar álbumes por texto (para la pestaña Buscador)
export const searchAlbums = async (query: string) => {
  const url = `${BASE_URL}?method=album.search&album=${encodeURIComponent(query)}&api_key=${API_KEY}&format=json&limit=15`;
  const response = await fetch(url);
  const data = await response.json();
  return data.results?.albummatches?.album || [];
};

// 2. Buscar artistas por texto
export const searchArtists = async (query: string) => {
  const url = `${BASE_URL}?method=artist.search&artist=${encodeURIComponent(query)}&api_key=${API_KEY}&format=json&limit=15`;
  const response = await fetch(url);
  const data = await response.json();
  return data.results?.artistmatches?.artist || [];
};

// 3. Buscar canciones por texto
export const searchTracks = async (query: string) => {
  const url = `${BASE_URL}?method=track.search&track=${encodeURIComponent(query)}&api_key=${API_KEY}&format=json&limit=15`;
  const response = await fetch(url);
  const data = await response.json();
  return data.results?.trackmatches?.track || [];
};

// 4. Traer álbumes populares por género (para Descubre / Tendencias y etiquetas #kpop, #Rock)
export const getTopAlbumsByTag = async (tag: string = 'pop') => {
  const url = `${BASE_URL}?method=tag.gettopalbums&tag=${encodeURIComponent(tag)}&api_key=${API_KEY}&format=json&limit=10`;
  const response = await fetch(url);
  const data = await response.json();
  return data.albums?.album || [];
};

// 5. Obtener detalle de un álbum (lista de canciones y duración)
export const getAlbumInfo = async (artist: string, album: string) => {
  const url = `${BASE_URL}?method=album.getinfo&artist=${encodeURIComponent(artist)}&album=${encodeURIComponent(album)}&api_key=${API_KEY}&format=json`;
  const response = await fetch(url);
  const data = await response.json();
  return data.album || null;
};

export interface AlbumTrack {
  name: string;
  artist: string;
  duration: string;
}

export const getAlbumTracks = async (artist: string, album: string): Promise<AlbumTrack[]> => {
  const url = `${BASE_URL}?method=album.getinfo&api_key=${API_KEY}&artist=${encodeURIComponent(artist)}&album=${encodeURIComponent(album)}&format=json`;
  const res = await fetch(url);
  const data = await res.json();

  const rawTracks = data?.album?.tracks?.track;
  if (!rawTracks) return [];

  const trackList = Array.isArray(rawTracks) ? rawTracks : [rawTracks];

  return trackList.map((t: any) => {
    const secs = Number(t.duration) || 0;
    const mins = Math.floor(secs / 60);
    const remSecs = String(secs % 60).padStart(2, '0');
    return {
      name: t.name,
      artist: typeof t.artist === 'string' ? t.artist : t.artist?.name || artist,
      duration: secs > 0 ? `${mins}:${remSecs} min` : '--:--',
    };
  });
};