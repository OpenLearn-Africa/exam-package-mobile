import { type InitialState } from '.';

export const actionTypes = {
  SET_RESULT: 'SET_RESULT',
  SET_ERROR: 'SET_ERROR',
  SET_LOADING: 'SET_LOADING',
  CLEAR: 'CLEAR',
};

export function reducer(
  state: InitialState,

  { type, payload }: { type: string; payload: any },
) {
  switch (type) {
    case actionTypes.SET_RESULT:
      return { ...state, result: payload };

    case actionTypes.SET_ERROR:
      return { ...state, error: payload };

    case actionTypes.SET_LOADING:
      return {
        ...state,
        loadinf: payload,
      };

    case actionTypes.CLEAR:
      return { ...state, result: null, error: null, loading: false };

    default:
      return { ...state };
  }
}
