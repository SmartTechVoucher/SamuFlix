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
  IonBackButton,
  IonButtons
} from '@ionic/react';
import { send, arrowBack } from 'ionicons/icons';
import './MinhasMensagens.css';

interface Contact {
  id: number;
  name: string;
  avatar: string;
  lastMessage: string;
  time: string;
  unread: number;
  online: boolean;
}

interface Message {
  id: number;
  text: string;
  sender: 'user' | 'contact';
  time: string;
}

const MinhasMensagens: React.FC = () => {
  const [searchText, setSearchText] = useState('');
  const [selectedContact, setSelectedContact] = useState<Contact | null>(null);
  const [messageText, setMessageText] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const contentRef = useRef<HTMLIonContentElement>(null);

  const [contacts] = useState<Contact[]>([
    {
      id: 1,
      name: 'João Silva',
      avatar: 'https://ui-avatars.com/api/?name=Joao+Silva&background=random',
      lastMessage: 'Ótimo vídeo! Obrigado por compartilhar',
      time: '10:30',
      unread: 2,
      online: true
    },
    {
      id: 2,
      name: 'Maria Santos',
      avatar: 'https://ui-avatars.com/api/?name=Maria+Santos&background=random',
      lastMessage: 'Quando vai lançar o próximo tutorial?',
      time: 'Ontem',
      unread: 0,
      online: false
    },
    {
      id: 3,
      name: 'Pedro Costa',
      avatar: 'https://ui-avatars.com/api/?name=Pedro+Costa&background=random',
      lastMessage: 'Consegui resolver o problema!',
      time: '2 dias',
      unread: 1,
      online: true
    },
    {
      id: 4,
      name: 'Ana Paula',
      avatar: 'https://ui-avatars.com/api/?name=Ana+Paula&background=random',
      lastMessage: 'Adorei seu canal 👍',
      time: '3 dias',
      unread: 0,
      online: false
    }
  ]);

  const openChat = (contact: Contact) => {
    setSelectedContact(contact);
    // Simular mensagens anteriores
    setMessages([
      { id: 1, text: 'Olá! Tudo bem?', sender: 'contact', time: '10:25' },
      { id: 2, text: 'Oi! Tudo ótimo, e você?', sender: 'user', time: '10:26' },
      { id: 3, text: contact.lastMessage, sender: 'contact', time: contact.time }
    ]);
  };

  const closeChat = () => {
    setSelectedContact(null);
    setMessages([]);
    setMessageText('');
  };

  const sendMessage = () => {
    if (!messageText.trim()) return;

    const newMessage: Message = {
      id: messages.length + 1,
      text: messageText,
      sender: 'user',
      time: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
    };

    setMessages([...messages, newMessage]);
    setMessageText('');

    // Auto scroll para a última mensagem
    setTimeout(() => {
      contentRef.current?.scrollToBottom(300);
    }, 100);
  };

  const handleKeyPress = (e: any) => {
    if (e.key === 'Enter') {
      sendMessage();
    }
  };

  const filteredContacts = contacts.filter(contact =>
    contact.name.toLowerCase().includes(searchText.toLowerCase())
  );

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
          <div className="messages-container">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`message ${message.sender === 'user' ? 'sent' : 'received'}`}
              >
                <div className="message-bubble">
                  <p>{message.text}</p>
                  <span className="message-time">{message.time}</span>
                </div>
              </div>
            ))}
          </div>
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
              onClick={sendMessage}
              disabled={!messageText.trim()}
            >
              <IonIcon icon={send} />
            </IonButton>
          </IonToolbar>
        </IonFooter>
      </IonPage>
    );
  }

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
      </IonContent>
    </IonPage>
  );
};

export default MinhasMensagens;