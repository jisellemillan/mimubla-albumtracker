import './Tab2.css';
import React, { useState } from 'react';
import {
  IonContent, IonHeader, IonPage, IonTitle, IonToolbar,
  IonSearchbar, IonChip, IonList, IonItem, IonThumbnail,
  IonLabel, IonButton, IonIcon, IonSpinner
} from '@ionic/react';

import { searchAlbums, searchArtists, searchTracks } from '../services/lastfmService';
import { addOutline, checkmarkOutline, musicalNotesOutline } from 'ionicons/icons';
import { useLibrary } from '../context/LibraryContext';

const Tab2: React.FC = () => {
  const { addAlbum, isSaved } = useLibrary();
const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<'albums' | 'artists' | 'tracks'>('albums');
  const [results, setResults] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async (texto: string, tipo = filter) => {
    setQuery(texto);
    if (texto.trim().length < 2) {
      setResults([]);
      return;
    }

    setLoading(true);
    try {
      let data = [];
      if (tipo === 'albums') data = await searchAlbums(texto);
      if (tipo === 'artists') data = await searchArtists(texto);
      if (tipo === 'tracks') data = await searchTracks(texto);
      setResults(data);
    } catch (error) {
      console.error('Error buscando en Last.fm:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Buscador</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen className="ion-padding">
        <h2 style={{ fontWeight: 'bold', marginBottom: '4px' }}>Encuentra tu sonido.</h2>
        <p style={{ color: '#8e8a99', marginTop: 0, fontSize: '14px' }}>
          Ese álbum que no te puedes sacar de la cabeza.
        </p>

        {/* Barra de búsqueda */}
        <IonSearchbar
          value={query}
          debounce={500}
          placeholder="Buscar álbum, artista o canción..."
          onIonInput={(e) => handleSearch(e.detail.value || '')}
        />

        {/* Filtros: Álbumes, Artistas, Canciones */}
        <div style={{ display: 'flex', gap: '8px', margin: '10px 0 16px' }}>
          <IonChip
            color={filter === 'albums' ? 'primary' : 'medium'}
            outline={filter !== 'albums'}
            onClick={() => { setFilter('albums'); handleSearch(query, 'albums'); }}
          >
            Álbumes
          </IonChip>
          <IonChip
            color={filter === 'artists' ? 'primary' : 'medium'}
            outline={filter !== 'artists'}
            onClick={() => { setFilter('artists'); handleSearch(query, 'artists'); }}
          >
            Artistas
          </IonChip>
          <IonChip
            color={filter === 'tracks' ? 'primary' : 'medium'}
            outline={filter !== 'tracks'}
            onClick={() => { setFilter('tracks'); handleSearch(query, 'tracks'); }}
          >
            Canciones
          </IonChip>
        </div>

        {/* Indicador de carga */}
        {loading && (
          <div style={{ textAlign: 'center', margin: '20px 0' }}>
            <IonSpinner name="crescent" color="primary" />
          </div>
        )}

        {/* Lista de resultados */}
        <IonList lines="none">
          {results.map((item, index) => {
          const imgUrl = item.image?.[2]?.['#text'] || '';
          const artistName = typeof item.artist === 'string' ? item.artist : item.artist?.name || '';
          const albumId = `${artistName}-${item.name}`.toLowerCase();
          const saved = isSaved(albumId);

          return (
            <IonItem key={index} style={{ marginBottom: '10px' }}>
              <IonThumbnail slot="start" style={{ borderRadius: '10px', overflow: 'hidden', background: '#f4f2f7', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {imgUrl ? (
                  <img src={imgUrl} alt={item.name} />
                ) : (
                  <IonIcon icon={musicalNotesOutline} size="large" color="medium" />
                )}
              </IonThumbnail>

              <IonLabel>
                <h2 style={{ fontWeight: '600' }}>{item.name}</h2>
                {artistName && <p>{artistName}</p>}
              </IonLabel>

              <IonButton
                fill={saved ? 'solid' : 'outline'}
                color="primary"
                shape="round"
                size="small"
                slot="end"
                onClick={() =>
                  addAlbum({
                    id: albumId,
                    name: item.name,
                    artist: artistName,
                    image: imgUrl,
                  })
                }
              >
                <IonIcon slot="icon-only" icon={saved ? checkmarkOutline : addOutline} />
              </IonButton>
            </IonItem>
          );
        })}
        </IonList>
      </IonContent>
    </IonPage>
  );
};

export default Tab2;
