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
  IonChip,
  IonRefresher,
  IonRefresherContent,
  IonSpinner,
  IonToast
} from '@ionic/react';
import { heart, play, trash, grid, list } from 'ionicons/icons';
import { useApp } from '../contexts/AppContext';
import './MeusFavoritos.css';

const MeusFavoritos: React.FC = () => {
  const { favorites, toggleFavorite, loadFavorites, loading } = useApp();
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  const removeFavorite = async (id: string, title: string) => {
    try {
      await toggleFavorite(id);
      setToastMessage(`"${title}" removido dos favoritos`);
      setShowToast(true);
    } catch (error) {
      console.error('Erro ao remover favorito:', error);
      setToastMessage('Erro ao remover favorito');
      setShowToast(true);
    }
  };

  const handleRefresh = async (event: CustomEvent) => {
    await loadFavorites();
    event.detail.complete();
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
        <IonRefresher slot="fixed" onIonRefresh={handleRefresh}>
          <IonRefresherContent></IonRefresherContent>
        </IonRefresher>

        <div className="favorites-header">
          <h2>
            <IonIcon icon={heart} color="danger" />
            {favorites.length} {favorites.length === 1 ? 'vídeo' : 'vídeos'} salvos
          </h2>
        </div>

        {loading ? (
          <div className="loading-container">
            <IonSpinner name="crescent" />
            <p>Carregando favoritos...</p>
          </div>
        ) : favorites.length === 0 ? (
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
                            <p className="added-date">Adicionado {video.uploadDate}</p>
                          </div>
                          
                          <IonButton
                            expand="block"
                            fill="outline"
                            color="danger"
                            onClick={() => removeFavorite(video.id, video.title)}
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
                          Adicionado {video.uploadDate}
                        </IonChip>
                      </div>
                      
                      <div className="list-actions">
                        <IonButton fill="clear" color="primary">
                          <IonIcon icon={play} />
                        </IonButton>
                        <IonButton
                          fill="clear"
                          color="danger"
                          onClick={() => removeFavorite(video.id, video.title)}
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

        <IonToast
          isOpen={showToast}
          onDidDismiss={() => setShowToast(false)}
          message={toastMessage}
          duration={2000}
          position="bottom"
        />
      </IonContent>
    </IonPage>
  );
};

export default MeusFavoritos;