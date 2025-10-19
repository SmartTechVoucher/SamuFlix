import React from 'react';
import { Redirect, Route } from 'react-router-dom';
import {
  IonApp,
  IonIcon,
  IonLabel,
  IonRouterOutlet,
  IonTabBar,
  IonTabButton,
  IonTabs,
  setupIonicReact
} from '@ionic/react';
import { IonReactRouter } from '@ionic/react-router';
import { 
  playCircle, 
  videocam, 
  heart, 
  chatbubbles 
} from 'ionicons/icons';

/* Context Provider */
import { AppProvider } from './contexts/AppContext';

/* Páginas */
import UltimosVideos from './pages/UltimosVideos';
import GravarVideo from './pages/GravarVideo';
import MeusFavoritos from './pages/MeusFavoritos';
import MinhasMensagens from './pages/MinhasMensagens';

/* Core CSS required for Ionic components */
import '@ionic/react/css/core.css';
import '@ionic/react/css/normalize.css';
import '@ionic/react/css/structure.css';
import '@ionic/react/css/typography.css';
import '@ionic/react/css/padding.css';
import '@ionic/react/css/float-elements.css';
import '@ionic/react/css/text-alignment.css';
import '@ionic/react/css/text-transformation.css';
import '@ionic/react/css/flex-utils.css';
import '@ionic/react/css/display.css';

/* Theme variables */
import './theme/variables.css';

setupIonicReact();

const App: React.FC = () => (
  <IonApp>
    <AppProvider>
      <IonReactRouter>
        <IonTabs>
          <IonRouterOutlet>
            <Route exact path="/ultimos-videos">
              <UltimosVideos />
            </Route>
            <Route exact path="/gravar-video">
              <GravarVideo />
            </Route>
            <Route exact path="/favoritos">
              <MeusFavoritos />
            </Route>
            <Route exact path="/mensagens">
              <MinhasMensagens />
            </Route>
            <Route exact path="/">
              <Redirect to="/ultimos-videos" />
            </Route>
          </IonRouterOutlet>
          
          <IonTabBar slot="bottom" className="tab-bar-custom">
            <IonTabButton tab="ultimos" href="/ultimos-videos">
              <IonIcon icon={playCircle} />
              <IonLabel>Últimos</IonLabel>
            </IonTabButton>
            
            <IonTabButton tab="gravar" href="/gravar-video">
              <IonIcon icon={videocam} />
              <IonLabel>Gravar</IonLabel>
            </IonTabButton>
            
            <IonTabButton tab="favoritos" href="/favoritos">
              <IonIcon icon={heart} />
              <IonLabel>Favoritos</IonLabel>
            </IonTabButton>
            
            <IonTabButton tab="mensagens" href="/mensagens">
              <IonIcon icon={chatbubbles} />
              <IonLabel>Mensagens</IonLabel>
            </IonTabButton>
          </IonTabBar>
        </IonTabs>
      </IonReactRouter>
    </AppProvider>
  </IonApp>
);

export default App;