export const useAuthFetch = () => {
  const { session } = useUserSession();
  const baseURL = useBaseURL();

  const authFetch = (url, options = {}) => {
    return $fetch(`${baseURL}${url}`, {
      ...options,
      headers: {
        Authorization: `Bearer ${session.value.token}`,
        ...options.headers,
      },
    });
  };

  return { authFetch };
};
