import validator from 'validator';

export const validateEmail = (email: string): boolean => {
  if (!email) return false;

  const emailPattern =
    /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|.(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
  return emailPattern.test(email.toLowerCase());
};

export const passwordStrength = (value: string): boolean =>
  validator.isStrongPassword(value, {
    minLength: 8,
    minUppercase: 1,
    minNumbers: 1,
    minSymbols: 1,
    minLowercase: 0,
  });
