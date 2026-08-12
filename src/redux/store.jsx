import {configureStore} from '@reduxjs/toolkit'
import videoreducer from './videoSlice'
import favouritereducer from './favouriteSlice'
import {
  persistStore,
  persistReducer,
} from "redux-persist";

import storageModule from "redux-persist/lib/storage";

const storage = storageModule.default || storageModule;

const persistConfig = {
  key: "favourite",
  storage,
};

const persistedFavouriteReducer = persistReducer(
  persistConfig,
  favouritereducer
);
export const store = configureStore({
    reducer:{
videos:videoreducer,
favourite:persistedFavouriteReducer
    },
      middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [
          "persist/PERSIST",
          "persist/REHYDRATE",
          "persist/PAUSE",
          "persist/FLUSH",
          "persist/PURGE",
          "persist/REGISTER",
        ],
      },
    }),
})

export const persistor = persistStore(store);