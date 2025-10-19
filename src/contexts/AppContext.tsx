import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import StorageService, { Video, Contact, Message } from '../services/StorageService';

interface AppContextType {
  // Vídeos
  videos: Video[];
  loadVideos: () => Promise<void>;
  addVideo: (video: Video) => Promise<void>;
  updateVideo: (videoId: string, updates: Partial<Video>) => Promise<void>;
  deleteVideo: (videoId: string) => Promise<void>;
  toggleFavorite: (videoId: string) => Promise<void>;
  
  // Favoritos
  favorites: Video[];
  loadFavorites: () => Promise<void>;
  
  // Contatos
  contacts: Contact[];
  loadContacts: () => Promise<void>;
  updateContact: (contactId: string, updates: Partial<Contact>) => Promise<void>;
  
  // Mensagens
  getMessages: (contactId: string) => Promise<Message[]>;
  sendMessage: (message: Message) => Promise<void>;
  clearUnread: (contactId: string) => Promise<void>;
  
  // Estado de carregamento
  loading: boolean;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [videos, setVideos] = useState<Video[]>([]);
  const [favorites, setFavorites] = useState<Video[]>([]);
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [loading, setLoading] = useState(true);

  // Carregar dados iniciais
  useEffect(() => {
    loadInitialData();
  }, []);

  const loadInitialData = async () => {
    setLoading(true);
    try {
      await Promise.all([
        loadVideos(),
        loadFavorites(),
        loadContacts()
      ]);
    } catch (error) {
      console.error('Erro ao carregar dados iniciais:', error);
    } finally {
      setLoading(false);
    }
  };

  // ============ VÍDEOS ============
  
  const loadVideos = async () => {
    try {
      const data = await StorageService.getVideos();
      setVideos(data);
    } catch (error) {
      console.error('Erro ao carregar vídeos:', error);
    }
  };

  const addVideo = async (video: Video) => {
    try {
      await StorageService.saveVideo(video);
      await loadVideos();
    } catch (error) {
      console.error('Erro ao adicionar vídeo:', error);
      throw error;
    }
  };

  const updateVideo = async (videoId: string, updates: Partial<Video>) => {
    try {
      await StorageService.updateVideo(videoId, updates);
      await loadVideos();
      await loadFavorites(); // Atualizar favoritos também
    } catch (error) {
      console.error('Erro ao atualizar vídeo:', error);
      throw error;
    }
  };

  const deleteVideo = async (videoId: string) => {
    try {
      await StorageService.deleteVideo(videoId);
      await loadVideos();
      await loadFavorites();
    } catch (error) {
      console.error('Erro ao deletar vídeo:', error);
      throw error;
    }
  };

  const toggleFavorite = async (videoId: string) => {
    try {
      await StorageService.toggleFavorite(videoId);
      await loadVideos();
      await loadFavorites();
    } catch (error) {
      console.error('Erro ao favoritar:', error);
      throw error;
    }
  };

  // ============ FAVORITOS ============
  
  const loadFavorites = async () => {
    try {
      const data = await StorageService.getFavorites();
      setFavorites(data);
    } catch (error) {
      console.error('Erro ao carregar favoritos:', error);
    }
  };

  // ============ CONTATOS ============
  
  const loadContacts = async () => {
    try {
      const data = await StorageService.getContacts();
      setContacts(data);
    } catch (error) {
      console.error('Erro ao carregar contatos:', error);
    }
  };

  const updateContact = async (contactId: string, updates: Partial<Contact>) => {
    try {
      await StorageService.updateContact(contactId, updates);
      await loadContacts();
    } catch (error) {
      console.error('Erro ao atualizar contato:', error);
      throw error;
    }
  };

  // ============ MENSAGENS ============
  
  const getMessages = async (contactId: string): Promise<Message[]> => {
    try {
      return await StorageService.getMessages(contactId);
    } catch (error) {
      console.error('Erro ao buscar mensagens:', error);
      return [];
    }
  };

  const sendMessage = async (message: Message) => {
    try {
      await StorageService.saveMessage(message);
      await loadContacts(); // Atualizar última mensagem
    } catch (error) {
      console.error('Erro ao enviar mensagem:', error);
      throw error;
    }
  };

  const clearUnread = async (contactId: string) => {
    try {
      await StorageService.clearMessagesUnread(contactId);
      await loadContacts();
    } catch (error) {
      console.error('Erro ao limpar não lidas:', error);
    }
  };

  const value: AppContextType = {
    videos,
    loadVideos,
    addVideo,
    updateVideo,
    deleteVideo,
    toggleFavorite,
    favorites,
    loadFavorites,
    contacts,
    loadContacts,
    updateContact,
    getMessages,
    sendMessage,
    clearUnread,
    loading
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};