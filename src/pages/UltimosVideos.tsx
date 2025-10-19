import React, { useState, useEffect } from 'react';
import {
  IonContent,
  IonHeader,
  IonPage,
  IonTitle,
  IonToolbar,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardTitle,
  IonIcon,
  IonButton,
  IonSearchbar,
  IonSpinner,
  IonRefresher,
  IonRefresherContent
} from '@ionic/react';
import { heart, heartOutline, share } from 'ionicons/icons';
import { useApp } from '../contexts/AppContext';
import './UltimosVideos.css';

const UltimosVideos: React.FC = () => {
  const { videos, toggleFavorite, loadVideos, loading } = useApp();
  const [searchText, setSearchText] = useState('');

  const handleToggleFavorite = async (id: string) => {
    try {
      await toggleFavorite(id);
    } catch (error) {
      console.error('Erro ao favoritar:', error);
    }
  };

  const handleRefresh = async (event: CustomEvent) => {
    await loadVideos();
    event.detail.complete();
  };

  const filteredVideos = videos.filter(video =>
    video.title.toLowerCase().includes(searchText.toLowerCase()) ||
    video.channel.toLowerCase().includes(searchText.toLowerCase())
  );

  if (loading) {
    return (
      <IonPage>
        <IonHeader>
          <IonToolbar color="danger">
            <IonTitle>Últimos Vídeos</IonTitle>
          </IonToolbar>
        </IonHeader>
        <IonContent className="ion-text-center ion-padding">
          <IonSpinner name="crescent" />
          <p>Carregando vídeos...</p>
        </IonContent>
      </IonPage>
    );
  }  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="danger">
          <IonTitle>Últimos Vídeos</IonTitle>
        </IonToolbar>
        <IonToolbar>
          <IonSearchbar
            value={searchText}
            onIonInput={e => setSearchText(e.detail.value!)}
            placeholder="Buscar vídeos..."
            animated
          />
        </IonToolbar>
      </IonHeader>
      
      <IonContent fullscreen>
        <IonRefresher slot="fixed" onIonRefresh={handleRefresh}>
          <IonRefresherContent></IonRefresherContent>
        </IonRefresher>

        <div className="video-list">
          {filteredVideos.map((video) => (
            <IonCard key={video.id} className="video-card">
              <div className="video-thumbnail-container">
                <img src={video.thumbnail} alt={video.title} />
                <div className="video-duration">{video.duration}</div>
              </div>
              
              <IonCardHeader>
                <IonCardTitle className="video-title">{video.title}</IonCardTitle>
              </IonCardHeader>
              
              <IonCardContent>
                <div className="video-info">
                  <p className="channel-name">{video.channel}</p>
                  <div className="video-metadata">
                    <span>{video.views} visualizações</span>
                    <span className="separator">•</span>
                    <span>{video.uploadDate}</span>
                  </div>
                </div>
                
                <div className="video-actions">
                  <IonButton
                    fill="clear"
                    size="small"
                    onClick={() => handleToggleFavorite(video.id)}
                  >
                    <IonIcon
                      slot="start"
                      icon={video.isFavorite ? heart : heartOutline}
                      color={video.isFavorite ? 'danger' : 'medium'}
                    />
                    {video.isFavorite ? 'Favoritado' : 'Favoritar'}
                  </IonButton>
                  
                  <IonButton fill="clear" size="small">
                    <IonIcon slot="start" icon={share} />
                    Compartilhar
                  </IonButton>
                </div>
              </IonCardContent>
            </IonCard>
          ))}

          {filteredVideos.length === 0 && (
            <div className="empty-state">
              <h3>Nenhum vídeo encontrado</h3>
              <p>Tente buscar por outro termo</p>
            </div>
          )}
        </div>
      </IonContent>
    </IonPage>
  );
};

export default UltimosVideos;