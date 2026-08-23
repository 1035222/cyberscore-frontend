function getEnvVar(key: string): string {
  const value = import.meta.env[key];
  if (!value) {
    throw new Error(`Falta la variable de entorno ${key}. Revisa tu archivo .env`);
  }
  return value;
}

export const env = {
  apiBaseUrl: getEnvVar("VITE_API_BASE_URL"),
} as const;
