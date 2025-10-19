import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';
import { Filesystem, Directory } from '@capacitor/filesystem';

export interface VideoCapture {
  webPath: string;
  format: string;
  saved: boolean;
}

class CameraService {
  
  /**
   * Captura foto da câmera
   */
  async takePhoto(): Promise<string | null> {
    try {
      const image = await Camera.getPhoto({
        quality: 90,
        allowEditing: false,
        resultType: CameraResultType.Uri,
        source: CameraSource.Camera
      });

      return image.webPath || null;
    } catch (error) {
      console.error('Erro ao capturar foto:', error);
      return null;
    }
  }

  /**
   * Captura vídeo da câmera
   * Nota: Capacitor não tem API nativa para vídeo, então usamos workaround
   */
  async captureVideo(): Promise<VideoCapture | null> {
    try {
      // Para vídeo, precisamos usar o input HTML5 ou plugin específico
      // Aqui simulamos a captura para o exemplo
      
      const image = await Camera.getPhoto({
        quality: 90,
        allowEditing: false,
        resultType: CameraResultType.Uri,
        source: CameraSource.Camera
      });

      if (image.webPath) {
        return {
          webPath: image.webPath,
          format: image.format || 'jpeg',
          saved: false
        };
      }

      return null;
    } catch (error) {
      console.error('Erro ao capturar vídeo:', error);
      return null;
    }
  }

  /**
   * Escolher foto da galeria
   */
  async pickFromGallery(): Promise<string | null> {
    try {
      const image = await Camera.getPhoto({
        quality: 90,
        allowEditing: false,
        resultType: CameraResultType.Uri,
        source: CameraSource.Photos
      });

      return image.webPath || null;
    } catch (error) {
      console.error('Erro ao escolher da galeria:', error);
      return null;
    }
  }

  /**
   * Salvar arquivo no dispositivo
   */
  async saveFile(base64Data: string, fileName: string): Promise<string | null> {
    try {
      const savedFile = await Filesystem.writeFile({
        path: `videos/${fileName}`,
        data: base64Data,
        directory: Directory.Data
      });

      return savedFile.uri;
    } catch (error) {
      console.error('Erro ao salvar arquivo:', error);
      return null;
    }
  }

  /**
   * Gerar thumbnail de vídeo
   */
  generateThumbnail(videoPath: string): string {
    // Simulação - em produção, use plugin específico ou canvas
    return videoPath;
  }

  /**
   * Converter para Base64
   */
  async convertToBase64(webPath: string): Promise<string | null> {
    try {
      const response = await fetch(webPath);
      const blob = await response.blob();
      
      return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onerror = reject;
        reader.onload = () => {
          if (typeof reader.result === 'string') {
            resolve(reader.result);
          } else {
            reject(new Error('Falha na conversão'));
          }
        };
        reader.readAsDataURL(blob);
      });
    } catch (error) {
      console.error('Erro ao converter para base64:', error);
      return null;
    }
  }

  /**
   * Verificar permissões de câmera
   */
  async checkPermissions(): Promise<boolean> {
    try {
      const permissions = await Camera.checkPermissions();
      return permissions.camera === 'granted';
    } catch (error) {
      console.error('Erro ao verificar permissões:', error);
      return false;
    }
  }

  /**
   * Solicitar permissões
   */
  async requestPermissions(): Promise<boolean> {
    try {
      const permissions = await Camera.requestPermissions();
      return permissions.camera === 'granted';
    } catch (error) {
      console.error('Erro ao solicitar permissões:', error);
      return false;
    }
  }
}

export default new CameraService();