import type { GenericErrorResponse } from '@/api/types';
import type { AxiosError } from 'axios';

interface OptionsProps {
  useErrorResponse?: boolean;
}

const parseError = <T extends GenericErrorResponse>(
  error: AxiosError<T | GenericErrorResponse>,
  options: OptionsProps = { useErrorResponse: false },
) => {
  const DEFAULT_MESSAGE = 'Error Occurred';

  if (error.response) {
    // The request was made and the server responded with a status code
    // that falls out of the range of 2xx
    const errorObject = error.response.data;

    if (!errorObject) return DEFAULT_MESSAGE;

    if (options.useErrorResponse) return errorObject.error;

    if (errorObject.message) return errorObject.message;

    return errorObject.error?.message ?? DEFAULT_MESSAGE;
  } else if (error.request) {
    // The request was made but no response was received
    // `error.request` is an instance of XMLHttpRequest in the browser and an instance of
    // http.ClientRequest in node.js
    // console.log(error.request);
    return DEFAULT_MESSAGE;
  } else {
    // Something happened in setting up the request that triggered an Error
    // console.log("Error", error.message);
    return DEFAULT_MESSAGE;
  }
};

export default parseError;
