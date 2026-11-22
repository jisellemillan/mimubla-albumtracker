import React, { useState, useEffect } from 'react';
import {
  IonContent, IonHeader, IonPage, IonTitle, IonToolbar,
  IonChip, IonList, IonItem, IonThumbnail, IonLabel,
  IonButton, IonIcon, IonSpinner
} from '@ionic/react';
import {
  trendingUpOutline, addOutline, checkmarkOutline, musicalNotesOutline
} from 'ionicons/icons';
import { getTopAlbumsByTag } from '../services/lastfmService';
import { useLibrary } from '../context/LibraryContext';


const Tab1: React.FC = () => {
  const { addAlbum, isSaved } = useLibrary();
  const [selectedTag, setSelectedTag] = useState<'pop' | 'kpop' | 'rock'>('kpop');
  const [albums, setAlbums] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Se ejecuta al abrir la pestaña y cada vez que cambias de chip (Tendencias, Pop, Rock)
  useEffect(() => {
    const fetchTrending = async () => {
      setLoading(true);
      try {
        const data = await getTopAlbumsByTag(selectedTag);
        setAlbums(data);
      } catch (error) {
        console.error('Error cargando tendencias:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchTrending();
  }, [selectedTag]);

  // El primer álbum va en la tarjeta grande "EN BUCLE", el resto en "Subiendo el volumen"
  const featuredAlbum = albums[0];
  const trendingList = albums.slice(1);


  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle style={{ fontWeight: 'bold' }}>mÏmubla</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent fullscreen className="ion-padding">
        {/* Chips superiores (Tendencias + géneros) */}
        <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
          <IonChip
            color={selectedTag === 'kpop' ? 'primary' : 'medium'}
            outline={selectedTag !== 'kpop'}
            onClick={() => setSelectedTag('kpop')}
          >
            <IonIcon icon={trendingUpOutline} />
            <IonLabel>Tendencias</IonLabel>
          </IonChip>
          <IonChip
            color={selectedTag === 'pop' ? 'primary' : 'medium'}
            outline={selectedTag !== 'pop'}
            onClick={() => setSelectedTag('pop')}
          >
            <IonLabel>Pop</IonLabel>
          </IonChip>
          <IonChip
            color={selectedTag === 'rock' ? 'primary' : 'medium'}
            outline={selectedTag !== 'rock'}
            onClick={() => setSelectedTag('rock')}
          >
            <IonLabel>Rock</IonLabel>
          </IonChip>
        </div>

        {loading ? (
          <div style={{ textAlign: 'center', marginTop: '40px' }}>
            <IonSpinner name="crescent" color="primary" />
          </div>
        ) : (
          <>
            {/* Tarjeta destacada: EN BUCLE */}
            {featuredAlbum && (() => {
              const imgUrl = featuredAlbum.image?.[3]?.['#text'] || featuredAlbum.image?.[2]?.['#text'] || '';
              const artistName = typeof featuredAlbum.artist === 'string' ? featuredAlbum.artist : featuredAlbum.artist?.name || '';
              const albumId = `${artistName}-${featuredAlbum.name}`.toLowerCase();
              const saved = isSaved(albumId);

              return (
                <div style={{
                  border: '1px solid #edeaf2',
                  borderRadius: '20px',
                  padding: '16px',
                  marginBottom: '24px',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.04)'
                }}>
                  <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                    <div style={{
                      width: '130px',
                      height: '130px',
                      borderRadius: '14px',
                      overflow: 'hidden',
                      background: '#f4f2f7',
                      flexShrink: 0,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      {imgUrl ? (
                        <img src={imgUrl} alt={featuredAlbum.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      ) : (
                        <IonIcon icon={musicalNotesOutline} size="large" color="medium" />
                      )}
                    </div>

                    <div>
                      <span style={{ fontSize: '11px', letterSpacing: '1px', color: '#8e8a99', fontWeight: '600' }}>
                        EN BUCLE
                      </span>
                      <h2 style={{ fontWeight: 'bold', fontSize: '20px', margin: '6px 0' }}>
                        Un viaje a otro universo.
                      </h2>
                      <p style={{ color: '#8e8a99', fontSize: '13px', margin: 0 }}>{artistName}</p>
                    </div>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '14px' }}>
                    <div style={{ fontSize: '18px', fontWeight: '500', textTransform: 'uppercase' }}>
                      {featuredAlbum.name}
                    </div>
                    <IonButton
                      fill={saved ? 'solid' : 'outline'}
                      color="primary"
                      shape="round"
                      onClick={() =>
                        addAlbum({
                          id: albumId,
                          name: featuredAlbum.name,
                          artist: artistName,
                          image: imgUrl,
                        })
                      }
                    >
                      <IonIcon slot="icon-only" icon={saved ? checkmarkOutline : addOutline} />
                    </IonButton>
                  </div>
                </div>
              );
            })()}

            {/* Sección: Subiendo el volumen */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
              <h3 style={{ fontWeight: 'bold', margin: 0 }}>Subiendo el volumen</h3>
            </div>

            <IonList lines="none">
              {trendingList.map((item, index) => {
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
                      <p>{artistName}</p>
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
          </>
        )}
      </IonContent>
    </IonPage>
  );
};

export default Tab1;