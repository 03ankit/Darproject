import { SET_INTRO_SEEN, SET_USER, LOGOUT, SET_AUTH_FORM } from './constant';



/** Call this once the user finishes / skips the intro slides */
export const setIntroSeen = () => ({
  type: SET_INTRO_SEEN,
});

/** Store logged-in user data (pass the user object from Firebase / API) */
export const setUser = (user) => ({
  type: SET_USER,
  payload: user,
});

/** Clear user session on logout */
export const logout = () => ({
  type: LOGOUT,
});

/**
 * Save auth form data to Redux (called from Login & Signup before navigating to OTP).
 * @param {object} data - e.g. { phone: '9876543210', countryCode: '+91', name: '', email: '' }
 */
export const setAuthForm = (data) => ({
  type: SET_AUTH_FORM,
  payload: data,
});
