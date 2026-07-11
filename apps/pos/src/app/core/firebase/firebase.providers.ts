import {
  EnvironmentProviders,
  InjectionToken,
  makeEnvironmentProviders,
} from '@angular/core';
import { FirebaseApp, initializeApp } from 'firebase/app';
import { Auth, getAuth } from 'firebase/auth';
import {
  Firestore,
  initializeFirestore,
  persistentLocalCache,
  persistentMultipleTabManager,
} from 'firebase/firestore';
import { environment } from '../../../environments/environment';

/**
 * Tokens de DI para las instancias de Firebase.
 * Los servicios / SignalStores inyectan estos tokens en vez de instanciar
 * Firebase por su cuenta, para que todo comparta una sola app inicializada.
 */
export const FIREBASE_APP = new InjectionToken<FirebaseApp>('FIREBASE_APP');
export const FIRESTORE = new InjectionToken<Firestore>('FIRESTORE');
export const FIREBASE_AUTH = new InjectionToken<Auth>('FIREBASE_AUTH');

/**
 * Inicializa Firebase una sola vez y expone App / Firestore / Auth por DI.
 * Firestore se configura con caché local persistente (IndexedDB) y soporte
 * multi-pestaña → la PWA funciona offline y sincroniza sola al volver la red.
 */
export function provideFirebase(): EnvironmentProviders {
  const app = initializeApp(environment.firebase);

  const firestore = initializeFirestore(app, {
    localCache: persistentLocalCache({
      tabManager: persistentMultipleTabManager(),
    }),
  });

  const auth = getAuth(app);

  return makeEnvironmentProviders([
    { provide: FIREBASE_APP, useValue: app },
    { provide: FIRESTORE, useValue: firestore },
    { provide: FIREBASE_AUTH, useValue: auth },
  ]);
}
