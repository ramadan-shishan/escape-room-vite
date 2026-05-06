import { TOKEN_KEY_NAME } from '../const/api';

const getToken = (): string => localStorage.getItem(TOKEN_KEY_NAME) ?? '';

const saveToken = (token: string): void => {
  localStorage.setItem(TOKEN_KEY_NAME, token);
};

const dropToken = (): void => {
  localStorage.removeItem(TOKEN_KEY_NAME);
};

export { getToken, saveToken, dropToken };
