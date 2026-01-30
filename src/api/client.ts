import { MOCK_USERS } from '../mocks/users';

export const fetchUsers = async () => {
  await new Promise((resolve) => setTimeout(resolve, 800));

  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/users');
    if (!response.ok) throw new Error();
    return await response.json();
  } catch (e) {
    console.warn('External API failed, using local mock data.');
    return MOCK_USERS;
  }
};
