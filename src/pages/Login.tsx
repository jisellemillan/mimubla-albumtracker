import React from 'react';
import { IonContent, IonPage, IonButton, IonIcon } from '@ionic/react';
import { logoGoogle, musicalNotesOutline } from 'ionicons/icons';
import { useAuth } from '../context/AuthContext';

const Login: React.FC = () => {
  const { loginWithGoogle } = useAuth();

  return (
    <IonPage>
      <IonContent fullscreen className="ion-padding">
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          height: '100%',
          textAlign: 'center',
          padding: '20px'
        }}>
          <div style={{
            width: '90px',
            height: '90px',
            borderRadius: '24px',
            background: '#f4f2f7',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '20px'
          }}>
            <IonIcon icon={musicalNotesOutline} style={{ fontSize: '44px', color: '#7c6f96' }} />
          </div>

          <h1 style={{ fontWeight: 'bold', fontSize: '28px', margin: '0 0 8px' }}>mÏmubla</h1>
          <p style={{ color: '#8e8a99', fontSize: '15px', marginBottom: '36px', maxWidth: '280px' }}>
            Descubre álbumes, arma tu colección y califica tu música favorita.
          </p>

          <IonButton
            expand="block"
            shape="round"
            color="primary"
            style={{ width: '100%', maxWidth: '280px', height: '48px' }}
            onClick={loginWithGoogle}
          >
            <IonIcon slot="start" icon={logoGoogle} />
            Continuar con Google
          </IonButton>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default Login;