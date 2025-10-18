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
  IonSearchbar,
  IonGrid,
  IonRow,
  IonCol,
  IonChip,
  IonLabel
} from '@ionic/react';
import { heart, heartOutline, share, time } from 'ionicons/icons';
import './UltimosVideos.css';

interface Video {
  id: number;
  title: string;
  thumbnail: string;
  duration: string;
  views: string;
  uploadDate: string;
  channel: string;
  isFavorite: boolean;
}

const UltimosVideos: React.FC = () => {
  const [searchText, setSearchText] = useState('');
  const [videos, setVideos] = useState<Video[]>([
    {
      id: 1,
      title: 'Como criar apps com Ionic Framework',
      thumbnail: 'https://via.placeholder.com/320x180/FF0000/FFFFFF?text=Video+1',
      duration: '12:45',
      views: '15K',
      uploadDate: '2 dias atrás',
      channel: 'Tech Academy',
      isFavorite: false
    },
    {
      id: 2,
      title: 'React Hooks: Guia Completo',
      thumbnail: 'https://via.placeholder.com/320x180/61DAFB/000000?text=Video+2',
      duration: '25:30',
      views: '32K',
      uploadDate: '1 semana atrás',
      channel: 'Dev Master',
      isFavorite: true
    },
    {
      id: 3,
      title: 'TypeScript para Iniciantes',
      thumbnail: 'https://via.placeholder.com/320x180/3178C6/FFFFFF?text=Video+3',
      duration: '18:20',
      views: '8.5K',
      uploadDate: '3 dias atrás',
      channel: 'Code Lab',
      isFavorite: false
    },
    {
      id: 4,
      title: 'Design Patterns em JavaScript',
      thumbnail: 'https://via.placeholder.com/320x180/F7DF1E/000000?text=Video+4',
      duration: '30:15',
      views: '45K',
      uploadDate: '5 dias atrás',
      channel: 'Pro Coders',
      isFavorite: false
    }
  ]);

  const toggleFavorite = (id: number) => {
    setVideos(videos.map(video => 
      video.id === id ? { ...video, isFavorite: !video.isFavorite } : video
    ));
  };

  const filteredVideos = videos.filter(video =>
    video.title.toLowerCase().includes(searchText.toLowerCase()) ||
    video.channel.toLowerCase().includes(searchText.toLowerCase())
  );

  return (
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
                    onClick={() => toggleFavorite(video.id)}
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
        </div>
      </IonContent>
    </IonPage>
  );
};

export default UltimosVideos;