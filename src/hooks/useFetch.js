import { useCallback, useState } from "react";

export default function useFetch(callback) {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const fetching = useCallback(async (...args) => {
    setIsLoading(true);
    setError("");

    try {
      await callback(...args);
    } catch (caughtError) {
      setError(caughtError instanceof Error ? caughtError.message : String(caughtError));
    } finally {
      setIsLoading(false);
    }
  }, [callback]);

  return [fetching, isLoading, error];
}
