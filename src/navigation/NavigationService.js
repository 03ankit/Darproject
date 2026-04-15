// The reason killed-state navigation fails is that navigate() is called
// before React has mounted. A ref-based service + delayed retry solves this.

import { createRef } from 'react';

export const navigationRef = createRef();

// Queue for navigations that fire before navigator is ready
let pendingNavigation = null;

export function navigate(name, params) {
  if (navigationRef.current?.isReady()) {
    navigationRef.current.navigate(name, params);
    pendingNavigation = null;
  } else {
    // Store it — App.js will flush this once navigator is ready
    console.log('⏳ Navigator not ready, queuing:', name, params);
    pendingNavigation = { name, params };
  }
}

export function getPendingNavigation() {
  return pendingNavigation;
}

export function clearPendingNavigation() {
  pendingNavigation = null;
}