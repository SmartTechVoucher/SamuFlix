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
  IonToast,
  IonActionSheet
} from '@ionic/react';
import {
  videocam,
  stopCircle,
  cloudUpload,
  camera,
  trash,
  image
} from 'ionicons/icons';
import { useApp } from '../contexts/AppContext';
import CameraService from '../services/CameraService';
import './GravarVideo.css';

const GravarVideo: React.FC = () => {
  const { addVideo } = useApp();
  const [isRecording, setIsRecording] = useState(false);
  const [recordedVideo, setRecordedVideo] = useState<string | null>(null);
  const [videoTitle, setVideoTitle] = useState('');
  const [videoDescription, setVideoDescription] = useState('');
  const [showAlert, setShowAlert] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [showActionSheet, setShowActionSheet] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const startRecording = async () => {
    // Verificar permissões primeiro
    const hasPermission = await CameraService.checkPermissions();
    
    if (!hasPermission) {
      const granted = await CameraService.requestPermissions();
      if (!granted) {
        setToastMessage('Permissão de câmera negada');
        setShowToast(true);
        return;
      }
    }

    setIsRecording(true);
    setRecordingTime(0);
    
    // Simular gravação com timer
    timerRef.current = setInterval(() => {
      setRecordingTime(prev => prev + 1);
    }, 1000);
  };

  const stopRecording = async () => {
    setIsRecording(false);
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
    
    // Capturar da câmera
    const videoPath = await CameraService.takePhoto();
    
    if (videoPath) {
      setRecordedVideo(videoPath);
    } else {
      setToastMessage('Erro ao capturar vídeo');
      setShowToast(true);
    }
  };

  const pickFromGallery = async () => {
    const videoPath = await CameraService.pickFromGallery();
    
    if (videoPath) {
      setRecordedVideo(videoPath);
      setRecordingTime(0);
    } else {
      setToastMessage('Nenhum arquivo selecionado');
      setShowToast(true);
    }
    
    setShowActionSheet(false);
  };

  const deleteVideo = () => {
    setRecordedVideo(null);
    setVideoTitle('');
    setVideoDescription('');
    setRecordingTime(0);
  };

  const uploadVideo = async () => {
    if (!videoTitle.trim()) {
      setShowAlert(true);
      return;
    }
    
    try {
      const newVideo = {
        id: Date.now().toString(),
        title: videoTitle,
        thumbnail: recordedVideo || 'https://via.placeholder.com/320x180/000000/FFFFFF?text=Novo+Video',
        duration: formatTime(recordingTime),
        views: '0',
        uploadDate: 'Agora',
        channel: 'Meu Canal',
        isFavorite: false,
        videoUrl: recordedVideo || undefined,
        description: videoDescription
      };

      await addVideo(newVideo);
      
      setToastMessage('Vídeo publicado com sucesso!');
      setShowToast(true);
      
      // Limpar formulário
      setTimeout(() => {
        deleteVideo();
      }, 1000);
      
    } catch (error) {
      console.error('Erro ao publicar:', error);
      setToastMessage('Erro ao publicar vídeo');
      setShowToast(true);
    }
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