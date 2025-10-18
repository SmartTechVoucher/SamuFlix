import React, { useState, useRef } from 'react';
import {
  IonContent,
  IonHeader,
  IonPage,
  IonTitle,
  IonToolbar,
  IonButton,
  IonIcon,
  IonCard,
  IonCardContent,
  IonInput,
  IonTextarea,
  IonList,
  IonItem,
  IonLabel,
  IonAlert,
  IonFab,
  IonFabButton
} from '@ionic/react';
import {
  videocam,
  stopCircle,
  play,
  trash,
  cloudUpload,
  camera
} from 'ionicons/icons';
import './GravarVideo.css';

const GravarVideo: React.FC = () => {
  const [isRecording, setIsRecording] = useState(false);
  const [recordedVideo, setRecordedVideo] = useState<string | null>(null);
  const [videoTitle, setVideoTitle] = useState('');
  const [videoDescription, setVideoDescription] = useState('');
  const [showAlert, setShowAlert] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const startRecording = () => {
    setIsRecording(true);
    setRecordingTime(0);
    
    // Simular gravação com timer
    timerRef.current = setInterval(() => {
      setRecordingTime(prev => prev + 1);
    }, 1000);
  };

  const stopRecording = () => {
    setIsRecording(false);
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
    
    // Simular vídeo gravado
    setRecordedVideo('https://via.placeholder.com/640x360/000000/FFFFFF?text=Video+Gravado');
  };

  const deleteVideo = () => {
    setRecordedVideo(null);
    setVideoTitle('');
    setVideoDescription('');
    setRecordingTime(0);
  };

  const uploadVideo = () => {
    if (!videoTitle.trim()) {
      setShowAlert(true);
      return;
    }
    
    // Aqui você implementaria o upload real
    console.log('Uploading video:', {
      title: videoTitle,
      description: videoDescription,
      duration: recordingTime
    });
    
    // Limpar após upload
    deleteVideo();
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="danger">
          <IonTitle>Gravar Vídeo</IonTitle>
        </IonToolbar>
      </IonHeader>
      
      <IonContent fullscreen className="gravar-video-content">
        <div className="camera-container">
          {!recordedVideo ? (
            <div className="camera-preview">
              <IonIcon icon={camera} className="camera-icon" />
              <p>Câmera não iniciada</p>
              {isRecording && (
                <div className="recording-indicator">
                  <div className="rec-dot"></div>
                  <span>REC {formatTime(recordingTime)}</span>
                </div>
              )}
            </div>
          ) : (
            <div className="video-preview">
              <img src={recordedVideo} alt="Vídeo gravado" />
              <div className="video-duration-badge">{formatTime(recordingTime)}</div>
            </div>
          )}
        </div>

        {!recordedVideo ? (
          <div className="recording-controls">
            <IonButton
              expand="block"
              color={isRecording ? 'danger' : 'primary'}
              size="large"
              onClick={isRecording ? stopRecording : startRecording}
              className="record-button"
            >
              <IonIcon slot="start" icon={isRecording ? stopCircle : videocam} />
              {isRecording ? 'Parar Gravação' : 'Iniciar Gravação'}
            </IonButton>
          </div>
        ) : (
          <IonCard>
            <IonCardContent>
              <IonList>
                <IonItem>
                  <IonLabel position="stacked">Título do Vídeo *</IonLabel>
                  <IonInput
                    value={videoTitle}
                    onIonInput={e => setVideoTitle(e.detail.value!)}
                    placeholder="Digite o título..."
                  />
                </IonItem>
                
                <IonItem>
                  <IonLabel position="stacked">Descrição</IonLabel>
                  <IonTextarea
                    value={videoDescription}
                    onIonInput={e => setVideoDescription(e.detail.value!)}
                    placeholder="Adicione uma descrição..."
                    rows={4}
                  />
                </IonItem>
              </IonList>
              
              <div className="upload-controls">
                <IonButton
                  expand="block"
                  color="success"
                  onClick={uploadVideo}
                >
                  <IonIcon slot="start" icon={cloudUpload} />
                  Publicar Vídeo
                </IonButton>
                
                <IonButton
                  expand="block"
                  color="medium"
                  fill="outline"
                  onClick={deleteVideo}
                >
                  <IonIcon slot="start" icon={trash} />
                  Descartar
                </IonButton>
              </div>
            </IonCardContent>
          </IonCard>
        )}

        <IonAlert
          isOpen={showAlert}
          onDidDismiss={() => setShowAlert(false)}
          header="Título obrigatório"
          message="Por favor, adicione um título ao vídeo antes de publicar."
          buttons={['OK']}
        />
      </IonContent>
    </IonPage>
  );
};

export default GravarVideo;