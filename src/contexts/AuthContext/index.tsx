import { useMemo, useReducer } from 'react';

import authContext from './context';
import { reducer } from './reducer';
import { User } from '@/models/user';

const intialState = {
  currentUser: {} as User,
  isLoggedIn: false,
};
export type InitialState = typeof intialState;

export type Action = { type: string; payload: any };

export default function AuthContextProvider({ children }: { children: any }) {
  const [state, dispatch] = useReducer(reducer, intialState);

  const value = useMemo(() => ({ state, dispatch }), [state]);

  return <authContext.Provider value={value}>{children}</authContext.Provider>;
}
