import AsyncStorage from '@react-native-async-storage/async-storage';
import { ACCESS_TOKEN_STORAGE_KEY } from '@/constants/variables';

export const storeUserToken = async (token: string) => {
  try {
    await AsyncStorage.setItem(ACCESS_TOKEN_STORAGE_KEY, token);
  } catch (e: any) {
    console.log(e);
    // saving error
  }
};

export const getUserToken = async () => {
  try {
    const value = await AsyncStorage.getItem(ACCESS_TOKEN_STORAGE_KEY);
    if (value !== null) {
      return value;
    }
  } catch (e) {
    console.log(e);
  }
};

export const removeUserToken = async () => {
  try {
    await AsyncStorage.removeItem(ACCESS_TOKEN_STORAGE_KEY);
    return true;
  } catch (exception: any) {
    console.log(exception);
    return false;
  }
};

export const clearStoreUser = async () => {
  try {
    await AsyncStorage.removeItem('myecurrencyng_user');
    await AsyncStorage.removeItem(ACCESS_TOKEN_STORAGE_KEY);
    return true;
  } catch (exception) {
    console.log(exception);
    return false;
  }
};

export const storeAsyncStorage = async (key: string, value: any) => {
  try {
    await AsyncStorage.setItem(key, value);
  } catch (e) {
    console.log(e);
    // saving error
  }
};

export const getItemAsyncStorage = async (key: string) => {
  try {
    const value = await AsyncStorage.getItem(key);
    if (value !== null) {
      return value;
    }
  } catch (e) {
    console.log(e);
    // error reading value
  }
};

export const removeItemValue = async (key: string) => {
  try {
    await AsyncStorage.removeItem(key);
    return true;
  } catch (exception) {
    console.log(exception);
    return false;
  }
};

export const setUser = async (user: any) => {
  try {
    const jsonValue = JSON.stringify(user);
    await AsyncStorage.setItem('myecurrencyng_user', jsonValue);
  } catch (e) {
    console.log(e);
    // saving error
  }
};

export const getUser = async () => {
  try {
    const jsonValue = await AsyncStorage.getItem('myecurrencyng_user');
    return jsonValue != null ? JSON.parse(jsonValue) : null;
  } catch (e) {
    console.log(e);
    // error reading value
  }
};
