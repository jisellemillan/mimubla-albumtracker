import React, { createContext, useContext, useState, useEffect } from 'react';

export interface SavedAlbum {
  id: string;
  name: string;
  artist: string;
  image: string;
  status: 'escuchado' | 'pendiente';
  rating: number; // 0 a 5 estrellas
}

interface LibraryContextType {
  albums: SavedAlbum[];
  addAlbum: (album: Omit<SavedAlbum, 'status' | 'rating'>) => void;
  removeAlbum: (id: string) => void;
  toggleStatus: (id: string) => void;
  setRating: (id: string, rating: number) => void;
  isSaved: (id: string) => boolean;
}

const LibraryContext = createContext<LibraryContextType | undefined>(undefined);

export const LibraryProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Carga los álbumes guardados en el dispositivo al abrir la app
  const [albums, setAlbums] = useState<SavedAlbum[]>(() => {
    const saved = localStorage.getItem('mimubla_albums');
    return saved ? JSON.parse(saved) : [];
  });

  // Cada vez que cambia la lista, la guarda automáticamente en localStorage
  useEffect(() => {
    localStorage.setItem('mimubla_albums', JSON.stringify(albums));
  }, [albums]);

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

  return (
    <LibraryContext.Provider value={{ albums, addAlbum, removeAlbum, toggleStatus, setRating, isSaved }}>
      {children}
    </LibraryContext.Provider>
  );
};

export const useLibrary = () => {
  const context = useContext(LibraryContext);
  if (!context) throw new Error('useLibrary debe usarse dentro de LibraryProvider');
  return context;
};