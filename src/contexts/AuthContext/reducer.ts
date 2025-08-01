import type { InitialState } from '.';

export const actionTypes = {
  SET_CURRENT_USER: 'SET_CURRENT_USER',
  SET_USER_SESSION: 'SET_USER_SESSION',
  LOGOUT: 'LOGOUT',
};

export function reducer(
  state: InitialState,

  { type, payload }: { type: string; payload: any },
) {
  switch (type) {
    case actionTypes.SET_CURRENT_USER:
      return { ...state, currentUser: payload };

    case actionTypes.SET_USER_SESSION:
      return { ...state, isLoggedIn: payload };

    case actionTypes.LOGOUT:
      return {
        ...state,
        currentUser: null,
        isLoggedIn: false,
      };

    default:
      return { ...state };
  }
}
