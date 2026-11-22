import React, { useState } from 'react';
import {
  IonContent, IonHeader, IonPage, IonTitle, IonToolbar,
  IonChip, IonList, IonItem, IonThumbnail, IonLabel,
  IonButton, IonIcon, IonButtons
} from '@ionic/react';
import {
  star, starOutline, checkmarkCircle, timeOutline,
  trashOutline, musicalNotesOutline, logOutOutline
} from 'ionicons/icons';
import { useLibrary } from '../context/LibraryContext';
import { useAuth } from '../context/AuthContext';

const Tab3: React.FC = () => {
  const { albums, toggleStatus, setRating, removeAlbum } = useLibrary();
  const { user, logout } = useAuth();
  const [filter, setFilter] = useState<'todos' | 'escuchado' | 'pendiente'>('todos');

  // Contadores dinámicos
  const totalCount = albums.length;
  const escuchadosCount = albums.filter((a) => a.status === 'escuchado').length;
  const pendientesCount = albums.filter((a) => a.status === 'pendiente').length;

  // Lista filtrada según el chip seleccionado
  const filteredAlbums = albums.filter((a) => {
    if (filter === 'todos') return true;
    return a.status === filter;
  });
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Mis álbumes</IonTitle>
            <IonButtons slot="end">
            {user?.photoURL && (
              <img
                src={user.photoURL}
                alt="Perfil"
                style={{ width: '30px', height: '30px', borderRadius: '50%', marginRight: '6px' }}
              />
            )}
            <IonButton color="danger" onClick={logout} title="Cerrar sesión">
              <IonIcon slot="icon-only" icon={logOutOutline} />
            </IonButton>
          </IonButtons>
        </IonToolbar>
      </IonHeader>

      <IonContent fullscreen className="ion-padding">
        <h2 style={{ fontWeight: 'bold', marginBottom: '4px' }}>Tu colección.</h2>
        <p style={{ color: '#8e8a99', marginTop: 0, fontSize: '14px' }}>
          Álbumes guardados, escuchados y pendientes de completar.
        </p>

        {/* Tarjetas de contadores */}
        <div style={{ display: 'flex', gap: '10px', margin: '16px 0' }}>
          <div style={{ flex: 1, background: '#f7f5fa', borderRadius: '14px', padding: '12px', textAlign: 'center' }}>
            <div style={{ fontSize: '12px', color: '#8e8a99' }}>Álbumes</div>
            <div style={{ fontSize: '22px', fontWeight: 'bold', color: '#1f1f29' }}>{totalCount}</div>
          </div>
          <div style={{ flex: 1, background: '#f7f5fa', borderRadius: '14px', padding: '12px', textAlign: 'center' }}>
            <div style={{ fontSize: '12px', color: '#8e8a99' }}>Escuchados</div>
            <div style={{ fontSize: '22px', fontWeight: 'bold', color: '#7c6f96' }}>{escuchadosCount}</div>
          </div>
          <div style={{ flex: 1, background: '#f7f5fa', borderRadius: '14px', padding: '12px', textAlign: 'center' }}>
            <div style={{ fontSize: '12px', color: '#8e8a99' }}>Pendientes</div>
            <div style={{ fontSize: '22px', fontWeight: 'bold', color: '#1f1f29' }}>{pendientesCount}</div>
          </div>
        </div>

        {/* Filtros */}
        <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
          <IonChip
            color={filter === 'todos' ? 'primary' : 'medium'}
            outline={filter !== 'todos'}
            onClick={() => setFilter('todos')}
          >
            Todos
          </IonChip>
          <IonChip
            color={filter === 'escuchado' ? 'primary' : 'medium'}
            outline={filter !== 'escuchado'}
            onClick={() => setFilter('escuchado')}
          >
            Escuchados
          </IonChip>
          <IonChip
            color={filter === 'pendiente' ? 'primary' : 'medium'}
            outline={filter !== 'pendiente'}
            onClick={() => setFilter('pendiente')}
          >
            Pendientes
          </IonChip>
        </div>

        {/* Mensaje si aún no hay álbumes */}
        {filteredAlbums.length === 0 ? (
          <div style={{ textAlign: 'center', color: '#8e8a99', marginTop: '40px' }}>
            <p>No hay álbumes en esta sección todavía.</p>
          </div>
        ) : (
          <IonList lines="none">
            {filteredAlbums.map((album) => (
              <IonItem key={album.id} style={{ marginBottom: '12px' }}>
                <IonThumbnail slot="start" style={{ borderRadius: '10px', overflow: 'hidden', background: '#f4f2f7', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {album.image ? (
                    <img src={album.image} alt={album.name} />
                  ) : (
                    <IonIcon icon={musicalNotesOutline} size="large" color="medium" />
                  )}
                </IonThumbnail>

                <IonLabel>
                  <h2 style={{ fontWeight: '600' }}>{album.name}</h2>
                  <p>{album.artist}</p>

                  {/* Calificación por estrellas (1 a 5) */}
                  <div style={{ display: 'flex', gap: '4px', marginTop: '6px' }}>
                    {[1, 2, 3, 4, 5].map((num) => (
                      <IonIcon
                        key={num}
                        icon={num <= album.rating ? star : starOutline}
                        style={{ color: num <= album.rating ? '#f5b301' : '#c8c4d1', fontSize: '18px', cursor: 'pointer' }}
                        onClick={() => setRating(album.id, num)}
                      />
                    ))}
                  </div>
                </IonLabel>

                {/* Botón para cambiar entre Escuchado y Pendiente */}
                <IonButton
                  fill="clear"
                  color={album.status === 'escuchado' ? 'primary' : 'medium'}
                  onClick={() => toggleStatus(album.id)}
                  title={album.status === 'escuchado' ? 'Marcar como pendiente' : 'Marcar como escuchado'}
                >
                  <IonIcon slot="icon-only" icon={album.status === 'escuchado' ? checkmarkCircle : timeOutline} />
                </IonButton>

                {/* Botón para eliminar */}
                <IonButton fill="clear" color="danger" onClick={() => removeAlbum(album.id)}>
                  <IonIcon slot="icon-only" icon={trashOutline} />
                </IonButton>
              </IonItem>
            ))}
          </IonList>
        )}
      </IonContent>
    </IonPage>
  );
};

export default Tab3;