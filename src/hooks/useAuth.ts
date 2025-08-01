import { useState, useEffect, useContext } from 'react';
import {
  getUser,
  clearStoreUser,
  setUser,
  getUserToken,
  storeUserToken,
  storeAsyncStorage,
} from '@/utils/asyncStorage';
import authContext from '@/contexts/AuthContext/context';
import { actionTypes } from '@/contexts/AuthContext/reducer';
import { User } from '@/models/user';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import { logoutUser } from 'services/auth';

function useAuth() {
  const context = useContext(authContext);
  const state = context?.state;
  const dispatch = context?.dispatch;
  const [token, setToken] = useState('');
  const [loading, setLoading] = useState(false);
  const [userData, setUserData] = useState('');

  function setCurrentUser(user: User) {
    dispatch({ type: actionTypes.SET_CURRENT_USER, payload: user });
  }

  function setUserSession(status: boolean) {
    dispatch({ type: actionTypes.SET_USER_SESSION, payload: status });
  }

  useEffect(() => {
    userToken();
  }, []);

  async function userToken() {
    setLoading(true);
    const uData = await getUser();
    const userToken = await getUserToken();
    setToken(userToken!);
    setUserData(uData);
    setCurrentUser(uData);
    setLoading(false);
  }

  useEffect(() => {
    initUserSession();
  }, [token, userData]);

  function checkSessionValidity() {
    try {
      return !!token && !!userData;
    } catch (err) {
      console.log(err);
      return false;
    }
  }

  function saveAuthTokenToStorage(token: string) {
    storeUserToken(token);
  }

  async function logout() {
    try {
      await clearStoreUser();
      // await AsyncStorage.removeItem('isLoggedIn');
      dispatch({ type: actionTypes.LOGOUT, payload: null });
    } catch (error) {
      return error;
    }
  }

  function initUserSession() {
    if (checkSessionValidity()) {
      return;
    }
  }

  const saveUser = async (user: User) => {
    await setUser(user);
    setCurrentUser(user);
  };

  function handleLogin(result: any) {
    const { user, token } = result || {};
    storeAsyncStorage('email', user?.email); // storage
    saveAuthTokenToStorage(token?.access_token); // storage
    saveUser(user); // react state

    if (user?.is_phone_verified && user?.access_code) {
      // return storeAsyncStorage('isLoggedIn', 'true');
      return setUserSession(true);
    }

    return;
  }

  return {
    currentUser: state.currentUser,
    isLoggedIn: state.isLoggedIn,
    checkSessionValidity,
    initUserSession,
    saveAuthTokenToStorage,
    token,
    loading,
    logout,
    saveUser,
    handleLogin,
    setUserSession,
  };
}

export { useAuth };
