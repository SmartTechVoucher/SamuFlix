import React, { useState, useRef, useEffect } from 'react';
import {
  IonContent,
  IonHeader,
  IonPage,
  IonTitle,
  IonToolbar,
  IonList,
  IonItem,
  IonAvatar,
  IonLabel,
  IonBadge,
  IonSearchbar,
  IonFooter,
  IonInput,
  IonButton,
  IonIcon,
  IonButtons,
  IonRefresher,
  IonRefresherContent,
  IonSpinner
} from '@ionic/react';
import { send, arrowBack } from 'ionicons/icons';
import { useApp } from '../contexts/AppContext';
import './MinhasMensagens.css';

const MinhasMensagens: React.FC = () => {
  const { contacts, getMessages, sendMessage, clearUnread, loadContacts, loading } = useApp();
  const [searchText, setSearchText] = useState('');
  const [selectedContact, setSelectedContact] = useState<any>(null);
  const [messageText, setMessageText] = useState('');
  const [messages, setMessages] = useState<any[]>([]);
  const [loadingMessages, setLoadingMessages] = useState(false);
  const contentRef = useRef<HTMLIonContentElement>(null);

  const openChat = async (contact: any) => {
    setSelectedContact(contact);
    setLoadingMessages(true);
    
    try {
      // Carregar mensagens do contato
      const loadedMessages = await getMessages(contact.id);
      setMessages(loadedMessages);
      
      // Limpar não lidas
      await clearUnread(contact.id);
      
      // Scroll para o final
      setTimeout(() => {
        contentRef.current?.scrollToBottom(300);
      }, 100);
    } catch (error) {
      console.error('Erro ao carregar mensagens:', error);
    } finally {
      setLoadingMessages(false);
    }
  };

  const closeChat = () => {
    setSelectedContact(null);
    setMessages([]);
    setMessageText('');
  };

  const handleSendMessage = async () => {
    if (!messageText.trim() || !selectedContact) return;

    const newMessage = {
      id: Date.now().toString(),
      text: messageText.trim(),
      sender: 'user' as const,
      time: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
      contactId: selectedContact.id
    };

    try {
      // Adicionar mensagem localmente primeiro (otimista)
      setMessages(prev => [...prev, newMessage]);
      setMessageText('');

      // Salvar no storage
      await sendMessage(newMessage);

      // Auto scroll para a última mensagem
      setTimeout(() => {
        contentRef.current?.scrollToBottom(300);
      }, 100);
    } catch (error) {
      console.error('Erro ao enviar mensagem:', error);
      // Remover mensagem se falhar
      setMessages(prev => prev.filter(m => m.id !== newMessage.id));
    }
  };

  const handleKeyPress = (e: any) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleRefresh = async (event: CustomEvent) => {
    await loadContacts();
    event.detail.complete();
  };

  const filteredContacts = contacts.filter(contact =>
    contact.name.toLowerCase().includes(searchText.toLowerCase())
  );

  // Renderizar Chat
  if (selectedContact) {
    return (
      <IonPage>
        <IonHeader>
          <IonToolbar color="danger">
            <IonButtons slot="start">
              <IonButton onClick={closeChat}>
                <IonIcon icon={arrowBack} />
              </IonButton>
            </IonButtons>
            <div className="chat-header-info">
              <IonAvatar className="header-avatar">
                <img src={selectedContact.avatar} alt={selectedContact.name} />
              </IonAvatar>
              <div>
                <IonTitle>{selectedContact.name}</IonTitle>
                <p className="online-status">
                  {selectedContact.online ? 'Online' : 'Offline'}
                </p>
              </div>
            </div>
          </IonToolbar>
        </IonHeader>

        <IonContent ref={contentRef} className="chat-content">
          {loadingMessages ? (
            <div className="loading-messages">
              <IonSpinner name="crescent" />
              <p>Carregando mensagens...</p>
            </div>
          ) : (
            <div className="messages-container">
              {messages.length === 0 ? (
                <div className="empty-chat">
                  <p>Nenhuma mensagem ainda</p>
                  <p className="hint">Envie a primeira mensagem! 👋</p>
                </div>
              ) : (
                messages.map((message) => (
                  <div
                    key={message.id}
                    className={`message ${message.sender === 'user' ? 'sent' : 'received'}`}
                  >
                    <div className="message-bubble">
                      <p>{message.text}</p>
                      <span className="message-time">{message.time}</span>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </IonContent>

        <IonFooter>
          <IonToolbar className="message-input-toolbar">
            <IonInput
              value={messageText}
              onIonInput={e => setMessageText(e.detail.value!)}
              onKeyPress={handleKeyPress}
              placeholder="Digite uma mensagem..."
              className="message-input"
            />
            <IonButton
              slot="end"
              color="primary"
              onClick={handleSendMessage}
              disabled={!messageText.trim()}
            >
              <IonIcon icon={send} />
            </IonButton>
          </IonToolbar>
        </IonFooter>
      </IonPage>
    );
  }

  // Renderizar Lista de Contatos
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="danger">
          <IonTitle>Minhas Mensagens</IonTitle>
        </IonToolbar>
        <IonToolbar>
          <IonSearchbar
            value={searchText}
            onIonInput={e => setSearchText(e.detail.value!)}
            placeholder="Buscar conversas..."
            animated
          />
        </IonToolbar>
      </IonHeader>
      
      <IonContent fullscreen>
        <IonRefresher slot="fixed" onIonRefresh={handleRefresh}>
          <IonRefresherContent></IonRefresherContent>
        </IonRefresher>

        {loading ? (
          <div className="loading-container">
            <IonSpinner name="crescent" />
            <p>Carregando conversas...</p>
          </div>
        ) : (
          <>
            <IonList>
              {filteredContacts.map((contact) => (
                <IonItem
                  key={contact.id}
                  button
                  onClick={() => openChat(contact)}
                  className="contact-item"
                >
                  <IonAvatar slot="start" className="contact-avatar">
                    <img src={contact.avatar} alt={contact.name} />
                    {contact.online && <div className="online-indicator"></div>}
                  </IonAvatar>
                  
                  <IonLabel>
                    <h2 className="contact-name">{contact.name}</h2>
                    <p className="last-message">{contact.lastMessage}</p>
                  </IonLabel>
                  
                  <div slot="end" className="contact-meta">
                    <span className="message-time">{contact.time}</span>
                    {contact.unread > 0 && (
                      <IonBadge color="danger" className="unread-badge">
                        {contact.unread}
                      </IonBadge>
                    )}
                  </div>
                </IonItem>
              ))}
            </IonList>

            {filteredContacts.length === 0 && (
              <div className="empty-state">
                <h3>Nenhuma conversa encontrada</h3>
                <p>Tente buscar por outro nome</p>
              </div>
            )}
          </>
        )}
      </IonContent>
    </IonPage>
  );
};

export default MinhasMensagens;