import React, { createContext, useContext, useState, useEffect } from 'react';

export interface SavedAlbum {
  id: string;
  name: string;
  artist: string;
  image: string;
  status: 'escuchado' | 'pendiente';
  rating: number;
}

interface LibraryContextType {
  albums: SavedAlbum[];
  addAlbum: (album: Omit<SavedAlbum, 'status' | 'rating'>) => void;
  removeAlbum: (id: string) => void;
  toggleStatus: (id: string) => void;
  setRating: (id: string, rating: number) => void;
  isSaved: (id: string) => boolean;
  trackRatings: Record<string, number>;
  setTrackRating: (trackId: string, rating: number) => void;
  getTrackRating: (trackId: string) => number;
}

const LibraryContext = createContext<LibraryContextType | undefined>(undefined);

export const LibraryProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [albums, setAlbums] = useState<SavedAlbum[]>(() => {
    const saved = localStorage.getItem('mimubla_albums');
    return saved ? JSON.parse(saved) : [];
  });

  const [trackRatings, setTrackRatings] = useState<Record<string, number>>(() => {
    const saved = localStorage.getItem('mimubla_track_ratings');
    return saved ? JSON.parse(saved) : {};
  });

  useEffect(() => {
    localStorage.setItem('mimubla_albums', JSON.stringify(albums));
  }, [albums]);

  useEffect(() => {
    localStorage.setItem('mimubla_track_ratings', JSON.stringify(trackRatings));
  }, [trackRatings]);

  const addAlbum = (album: Omit<SavedAlbum, 'status' | 'rating'>) => {
    if (albums.some((a) => a.id === album.id)) return;
    setAlbums((prev) => [{ ...album, status: 'pendiente', rating: 0 }, ...prev]);
  };

  const removeAlbum = (id: string) => {
    setAlbums((prev) => prev.filter((a) => a.id !== id));
  };

  const toggleStatus = (id: string) => {
    setAlbums((prev) =>
      prev.map((a) =>
        a.id === id ? { ...a, status: a.status === 'escuchado' ? 'pendiente' : 'escuchado' } : a
      )
    );
  };

  const setRating = (id: string, rating: number) => {
    setAlbums((prev) => prev.map((a) => (a.id === id ? { ...a, rating } : a)));
  };

  const isSaved = (id: string) => albums.some((a) => a.id === id);

  const setTrackRating = (trackId: string, rating: number) => {
    setTrackRatings((prev) => ({ ...prev, [trackId]: rating }));
  };

  const getTrackRating = (trackId: string) => trackRatings[trackId] || 0;

  return (
    <LibraryContext.Provider
      value={{
        albums,
        addAlbum,
        removeAlbum,
        toggleStatus,
        setRating,
        isSaved,
        trackRatings,
        setTrackRating,
        getTrackRating,
      }}
    >
      {children}
    </LibraryContext.Provider>
  );
};

export const useLibrary = () => {
  const context = useContext(LibraryContext);
  if (!context) throw new Error('useLibrary debe usarse dentro de LibraryProvider');
  return context;
};