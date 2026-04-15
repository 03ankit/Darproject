import { createStore } from 'redux';
import { persistStore, persistReducer } from 'redux-persist';
import AsyncStorage from '@react-native-async-storage/async-storage';
import appReducer from './reducer';

// ── Persist Config ─────────────────────────────────────────────
// All keys in appReducer will be saved to AsyncStorage automatically.
// If you want to blacklist a key (e.g. keep it in-memory only), add it to `blacklist`.
const persistConfig = {
  key: 'root',
  storage: AsyncStorage,
  whitelist: ['introSeen', 'user', 'authForm', 'isLoggedIn'], // only these slices are persisted
};

const persistedReducer = persistReducer(persistConfig, appReducer);

// ── Store ──────────────────────────────────────────────────────
export const store = createStore(persistedReducer);
export const persistor = persistStore(store);
