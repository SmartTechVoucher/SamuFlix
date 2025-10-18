import React, { useState } from 'react';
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
  IonSegment,
  IonSegmentButton,
  IonLabel,
  IonGrid,
  IonRow,
  IonCol,
  IonChip
} from '@ionic/react';
import { heart, play, trash, grid, list } from 'ionicons/icons';
import './MeusFavoritos.css';

interface FavoriteVideo {
  id: number;
  title: string;
  thumbnail: string;
  duration: string;
  channel: string;
  addedDate: string;
}

const MeusFavoritos: React.FC = () => {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [favorites, setFavorites] = useState<FavoriteVideo[]>([
    {
      id: 1,
      title: 'React Hooks: Guia Completo',
      thumbnail: 'https://via.placeholder.com/320x180/61DAFB/000000?text=Video+1',
      duration: '25:30',
      channel: 'Dev Master',
      addedDate: '1 semana atrás'
    },
    {
      id: 2,
      title: 'Ionic Framework Avançado',
      thumbnail: 'https://via.placeholder.com/320x180/3880FF/FFFFFF?text=Video+2',
      duration: '35:45',
      channel: 'Mobile Dev',
      addedDate: '3 dias atrás'
    },
    {
      id: 3,
      title: 'Capacitor Plugins Tutorial',
      thumbnail: 'https://via.placeholder.com/320x180/53B9FF/000000?text=Video+3',
      duration: '15:20',
      channel: 'Tech Academy',
      addedDate: '2 dias atrás'
    }
  ]);

  const removeFavorite = (id: number) => {
    setFavorites(favorites.filter(fav => fav.id !== id));
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="danger">
          <IonTitle>Meus Favoritos</IonTitle>
        </IonToolbar>
        <IonToolbar>
          <IonSegment
            value={viewMode}
            onIonChange={e => setViewMode(e.detail.value as 'grid' | 'list')}
          >
            <IonSegmentButton value="grid">
              <IonIcon icon={grid} />
              <IonLabel>Grade</IonLabel>
            </IonSegmentButton>
            <IonSegmentButton value="list">
              <IonIcon icon={list} />
              <IonLabel>Lista</IonLabel>
            </IonSegmentButton>
          </IonSegment>
        </IonToolbar>
      </IonHeader>
      
      <IonContent fullscreen>
        <div className="favorites-header">
          <h2>
            <IonIcon icon={heart} color="danger" />
            {favorites.length} {favorites.length === 1 ? 'vídeo' : 'vídeos'} salvos
          </h2>
        </div>

        {favorites.length === 0 ? (
          <div className="empty-state">
            <IonIcon icon={heart} size="large" color="medium" />
            <h3>Nenhum favorito ainda</h3>
            <p>Os vídeos que você favoritar aparecerão aqui</p>
          </div>
        ) : (
          <div className={`favorites-list ${viewMode}-view`}>
            {viewMode === 'grid' ? (
              <IonGrid>
                <IonRow>
                  {favorites.map((video) => (
                    <IonCol size="12" sizeMd="6" sizeLg="4" key={video.id}>
                      <IonCard className="favorite-card">
                        <div className="video-thumbnail-container">
                          <img src={video.thumbnail} alt={video.title} />
                          <div className="video-duration">{video.duration}</div>
                          <IonButton
                            className="play-overlay"
                            fill="clear"
                            size="large"
                          >
                            <IonIcon icon={play} color="light" />
                          </IonButton>
                        </div>
                        
                        <IonCardHeader>
                          <IonCardTitle className="video-title">
                            {video.title}
                          </IonCardTitle>
                        </IonCardHeader>
                        
                        <IonCardContent>
                          <div className="video-info">
                            <p className="channel-name">{video.channel}</p>
                            <p className="added-date">Adicionado {video.addedDate}</p>
                          </div>
                          
                          <IonButton
                            expand="block"
                            fill="outline"
                            color="danger"
                            onClick={() => removeFavorite(video.id)}
                          >
                            <IonIcon slot="start" icon={trash} />
                            Remover
                          </IonButton>
                        </IonCardContent>
                      </IonCard>
                    </IonCol>
                  ))}
                </IonRow>
              </IonGrid>
            ) : (
              favorites.map((video) => (
                <IonCard key={video.id} className="favorite-list-item">
                  <IonCardContent>
                    <div className="list-item-content">
                      <div className="thumbnail-small">
                        <img src={video.thumbnail} alt={video.title} />
                        <div className="duration-badge">{video.duration}</div>
                      </div>
                      
                      <div className="video-details">
                        <h3>{video.title}</h3>
                        <p>{video.channel}</p>
                        <IonChip color="medium" className="date-chip">
                          Adicionado {video.addedDate}
                        </IonChip>
                      </div>
                      
                      <div className="list-actions">
                        <IonButton fill="clear" color="primary">
                          <IonIcon icon={play} />
                        </IonButton>
                        <IonButton
                          fill="clear"
                          color="danger"
                          onClick={() => removeFavorite(video.id)}
                        >
                          <IonIcon icon={trash} />
                        </IonButton>
                      </div>
                    </div>
                  </IonCardContent>
                </IonCard>
              ))
            )}
          </div>
        )}
      </IonContent>
    </IonPage>
  );
};

export default MeusFavoritos;