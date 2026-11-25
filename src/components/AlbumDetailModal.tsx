import React, { useState, useEffect } from 'react';
import {
  IonModal, IonHeader, IonToolbar, IonButtons, IonButton, IonIcon,
  IonContent, IonSpinner, IonList, IonItem, IonLabel
} from '@ionic/react';
import {
  chevronBackOutline, musicalNotesOutline, star, starOutline
} from 'ionicons/icons';
import { getAlbumTracks, AlbumTrack } from '../services/lastfmService';
import { useLibrary } from '../context/LibraryContext';

interface AlbumDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  album: { id: string; name: string; artist: string; image: string } | null;
}

const AlbumDetailModal: React.FC<AlbumDetailModalProps> = ({ isOpen, onClose, album }) => {
  const { getTrackRating, setTrackRating } = useLibrary();
  const [tracks, setTracks] = useState<AlbumTrack[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!isOpen || !album) return;
    const loadTracks = async () => {
      setLoading(true);
      try {
        const data = await getAlbumTracks(album.artist, album.name);
        setTracks(data);
      } catch (error) {
        console.error('Error cargando canciones:', error);
        setTracks([]);
      } finally {
        setLoading(false);
      }
    };
    loadTracks();
  }, [isOpen, album]);

  return (
    <IonModal isOpen={isOpen} onDidDismiss={onClose}>
      <IonHeader className="ion-no-border">
        <IonToolbar>
          <IonButtons slot="start">
            <IonButton onClick={onClose} color="dark">
              <IonIcon slot="icon-only" icon={chevronBackOutline} />
            </IonButton>
          </IonButtons>
          <div style={{ fontWeight: 'bold', fontSize: '18px', textTransform: 'uppercase' }}>
            {album?.artist}
          </div>
        </IonToolbar>
      </IonHeader>

      <IonContent fullscreen className="ion-padding">
        {album && (
          <>
            {/* Portada centrada */}
            <div style={{ display: 'flex', justifyContent: 'center', margin: '10px 0 20px' }}>
              <div style={{
                width: '210px',
                height: '210px',
                borderRadius: '20px',
                overflow: 'hidden',
                background: '#f4f2f7',
                boxShadow: '0 8px 20px rgba(0,0,0,0.08)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                {album.image ? (
                  <img src={album.image} alt={album.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                ) : (
                  <IonIcon icon={musicalNotesOutline} style={{ fontSize: '72px', color: '#2b3445' }} />
                )}
              </div>
            </div>

            {/* Título del álbum */}
            <h2 style={{ fontWeight: 'bold', textTransform: 'uppercase', marginBottom: '16px' }}>
              {album.name}
            </h2>

            {/* Lista de canciones */}
            {loading ? (
              <div style={{ textAlign: 'center', marginTop: '30px' }}>
                <IonSpinner name="crescent" color="primary" />
              </div>
            ) : tracks.length === 0 ? (
              <p style={{ color: '#8e8a99', textAlign: 'center' }}>
                Last.fm no tiene la lista de canciones registrada para este álbum.
              </p>
            ) : (
              <IonList lines="none">
                {tracks.map((track, idx) => {
                  const trackId = `${album.artist}-${album.name}-${track.name}`.toLowerCase();
                  const rating = getTrackRating(trackId);

                  return (
                    <IonItem key={idx} style={{ marginBottom: '10px' }}>
                      <IonIcon icon={musicalNotesOutline} slot="start" style={{ fontSize: '24px', color: '#2b3445' }} />

                      <IonLabel>
                        <h3 style={{ fontWeight: 'bold', margin: 0 }}>{track.name}</h3>
                        <p style={{ margin: '2px 0', fontSize: '12px', color: '#8e8a99' }}>
                          {track.artist} • {track.duration}
                        </p>

                        {/* Estrellitas por canción */}
                        <div style={{ display: 'flex', gap: '4px', marginTop: '4px' }}>
                          {[1, 2, 3, 4, 5].map((num) => (
                            <IonIcon
                              key={num}
                              icon={num <= rating ? star : starOutline}
                              style={{ color: num <= rating ? '#f5b301' : '#c8c4d1', fontSize: '16px', cursor: 'pointer' }}
                              onClick={() => setTrackRating(trackId, num)}
                            />
                          ))}
                        </div>
                      </IonLabel>
                    </IonItem>
                  );
                })}
              </IonList>
            )}
          </>
        )}
      </IonContent>
    </IonModal>
  );
};

export default AlbumDetailModal;