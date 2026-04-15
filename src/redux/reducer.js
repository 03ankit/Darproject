import { SET_INTRO_SEEN, SET_USER, LOGOUT, SET_AUTH_FORM } from './constant';

// ── Initial State ──────────────────────────────────────────────
const initialState = {
  introSeen: false,   // becomes true after user finishes/skips intro (persisted)
  user: null,         // logged-in user object (persisted)
  isLoggedIn: false,  // true once OTP verified (persisted)
  authForm: {         // temp form data shared across auth screens
    phone: '',
    countryCode: '',
    name: '',
    email: '',
    country: '',
  },
};

// ── Root Reducer ───────────────────────────────────────────────
const appReducer = (state = initialState, action) => {
  switch (action.type) {

    case SET_INTRO_SEEN:
      return { ...state, introSeen: true };

    case SET_USER:
      return { ...state, user: action.payload, isLoggedIn: true };

    case SET_AUTH_FORM:
      return { ...state, authForm: { ...state.authForm, ...action.payload } };

    case LOGOUT:
      // Clear user & session; authForm reset so next login is fresh
      return { ...state, user: null, isLoggedIn: false, authForm: initialState.authForm };

    default:
      return state;
  }
};

export default appReducer;
