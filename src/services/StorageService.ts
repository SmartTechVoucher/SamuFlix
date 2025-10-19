import { Preferences } from '@capacitor/preferences';

export interface Video {
  id: string;
  title: string;
  thumbnail: string;
  duration: string;
  views: string;
  uploadDate: string;
  channel: string;
  isFavorite: boolean;
  videoUrl?: string;
  description?: string;
}

export interface Message {
  id: string;
  text: string;
  sender: 'user' | 'contact';
  time: string;
  contactId: string;
}

export interface Contact {
  id: string;
  name: string;
  avatar: string;
  lastMessage: string;
  time: string;
  unread: number;
  online: boolean;
}

class StorageService {
  // Chaves para armazenamento
  private readonly KEYS = {
    VIDEOS: 'videos',
    FAVORITES: 'favorites',
    CONTACTS: 'contacts',
    MESSAGES: 'messages',
    USER_PROFILE: 'userProfile'
  };

  // ============ VÍDEOS ============
  
  async getVideos(): Promise<Video[]> {
    try {
      const { value } = await Preferences.get({ key: this.KEYS.VIDEOS });
      return value ? JSON.parse(value) : this.getDefaultVideos();
    } catch (error) {
      console.error('Erro ao buscar vídeos:', error);
      return this.getDefaultVideos();
    }
  }

  async saveVideo(video: Video): Promise<void> {
    try {
      const videos = await this.getVideos();
      videos.unshift(video); // Adiciona no início
      await Preferences.set({
        key: this.KEYS.VIDEOS,
        value: JSON.stringify(videos)
      });
    } catch (error) {
      console.error('Erro ao salvar vídeo:', error);
      throw error;
    }
  }

  async updateVideo(videoId: string, updates: Partial<Video>): Promise<void> {
    try {
      const videos = await this.getVideos();
      const index = videos.findIndex(v => v.id === videoId);
      if (index !== -1) {
        videos[index] = { ...videos[index], ...updates };
        await Preferences.set({
          key: this.KEYS.VIDEOS,
          value: JSON.stringify(videos)
        });
      }
    } catch (error) {
      console.error('Erro ao atualizar vídeo:', error);
      throw error;
    }
  }

  async deleteVideo(videoId: string): Promise<void> {
    try {
      const videos = await this.getVideos();
      const filtered = videos.filter(v => v.id !== videoId);
      await Preferences.set({
        key: this.KEYS.VIDEOS,
        value: JSON.stringify(filtered)
      });
    } catch (error) {
      console.error('Erro ao deletar vídeo:', error);
      throw error;
    }
  }

  // ============ FAVORITOS ============
  
  async toggleFavorite(videoId: string): Promise<boolean> {
    try {
      const videos = await this.getVideos();
      const video = videos.find(v => v.id === videoId);
      
      if (video) {
        video.isFavorite = !video.isFavorite;
        await this.updateVideo(videoId, { isFavorite: video.isFavorite });
        return video.isFavorite;
      }
      return false;
    } catch (error) {
      console.error('Erro ao favoritar:', error);
      throw error;
    }
  }

  async getFavorites(): Promise<Video[]> {
    try {
      const videos = await this.getVideos();
      return videos.filter(v => v.isFavorite);
    } catch (error) {
      console.error('Erro ao buscar favoritos:', error);
      return [];
    }
  }

  // ============ CONTATOS ============
  
  async getContacts(): Promise<Contact[]> {
    try {
      const { value } = await Preferences.get({ key: this.KEYS.CONTACTS });
      return value ? JSON.parse(value) : this.getDefaultContacts();
    } catch (error) {
      console.error('Erro ao buscar contatos:', error);
      return this.getDefaultContacts();
    }
  }

  async updateContact(contactId: string, updates: Partial<Contact>): Promise<void> {
    try {
      const contacts = await this.getContacts();
      const index = contacts.findIndex(c => c.id === contactId);
      if (index !== -1) {
        contacts[index] = { ...contacts[index], ...updates };
        await Preferences.set({
          key: this.KEYS.CONTACTS,
          value: JSON.stringify(contacts)
        });
      }
    } catch (error) {
      console.error('Erro ao atualizar contato:', error);
      throw error;
    }
  }

  // ============ MENSAGENS ============
  
  async getMessages(contactId: string): Promise<Message[]> {
    try {
      const { value } = await Preferences.get({ key: `${this.KEYS.MESSAGES}_${contactId}` });
      return value ? JSON.parse(value) : [];
    } catch (error) {
      console.error('Erro ao buscar mensagens:', error);
      return [];
    }
  }

  async saveMessage(message: Message): Promise<void> {
    try {
      const messages = await this.getMessages(message.contactId);
      messages.push(message);
      await Preferences.set({
        key: `${this.KEYS.MESSAGES}_${message.contactId}`,
        value: JSON.stringify(messages)
      });

      // Atualizar última mensagem do contato
      await this.updateContact(message.contactId, {
        lastMessage: message.text,
        time: message.time,
        unread: message.sender === 'contact' ? 1 : 0
      });
    } catch (error) {
      console.error('Erro ao salvar mensagem:', error);
      throw error;
    }
  }

  async clearMessagesUnread(contactId: string): Promise<void> {
    try {
      await this.updateContact(contactId, { unread: 0 });
    } catch (error) {
      console.error('Erro ao limpar não lidas:', error);
    }
  }

  // ============ DADOS PADRÃO ============
  
  private getDefaultVideos(): Video[] {
    return [
      {
        id: '1',
        title: 'Como criar apps com Ionic Framework',
        thumbnail: 'https://via.placeholder.com/320x180/FF0000/FFFFFF?text=Video+1',
        duration: '12:45',
        views: '15K',
        uploadDate: '2 dias atrás',
        channel: 'Tech Academy',
        isFavorite: false
      },
      {
        id: '2',
        title: 'React Hooks: Guia Completo',
        thumbnail: 'https://via.placeholder.com/320x180/61DAFB/000000?text=Video+2',
        duration: '25:30',
        views: '32K',
        uploadDate: '1 semana atrás',
        channel: 'Dev Master',
        isFavorite: false
      },
      {
        id: '3',
        title: 'TypeScript para Iniciantes',
        thumbnail: 'https://via.placeholder.com/320x180/3178C6/FFFFFF?text=Video+3',
        duration: '18:20',
        views: '8.5K',
        uploadDate: '3 dias atrás',
        channel: 'Code Lab',
        isFavorite: false
      }
    ];
  }

  private getDefaultContacts(): Contact[] {
    return [
      {
        id: '1',
        name: 'João Silva',
        avatar: 'https://ui-avatars.com/api/?name=Joao+Silva&background=random',
        lastMessage: 'Ótimo vídeo! Obrigado por compartilhar',
        time: '10:30',
        unread: 2,
        online: true
      },
      {
        id: '2',
        name: 'Maria Santos',
        avatar: 'https://ui-avatars.com/api/?name=Maria+Santos&background=random',
        lastMessage: 'Quando vai lançar o próximo tutorial?',
        time: 'Ontem',
        unread: 0,
        online: false
      }
    ];
  }

  // ============ LIMPAR TUDO ============
  
  async clearAll(): Promise<void> {
    try {
      await Preferences.clear();
    } catch (error) {
      console.error('Erro ao limpar dados:', error);
    }
  }
}

export default new StorageService();