import { useState, useCallback } from 'react';

// T yahan function ke arguments ki type hai, aur R return type hai
const useApi = <T extends any[], R>(apiFunction: (...args: T) => Promise<any>) => {
  const [data, setData] = useState<R | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const execute = useCallback(async (...args: T) => {
    try {
      setLoading(true);
      setError(null);
      const result = await apiFunction(...args);
      
      // Check karein ke result.data exist karta hai ya direct result save karna hai
      const responseData = result?.data ?? result;
      setData(responseData);
      
      return result;
    } catch (err: any) {
      const errorMessage = err.message || 'An error occurred';
      setError(errorMessage);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [apiFunction]);

  return { data, loading, error, execute };
};

export default useApi;