const READ_POSTS_KEY = 'readPostIds';

export const getReadPostIds = (): Set<number> => {
  try {
    const stored = localStorage.getItem(READ_POSTS_KEY);
    if (stored) {
      const ids = JSON.parse(stored);
      return new Set(ids);
    }
  } catch (error) {
    console.error('Error reading from localStorage:', error);
  }
  return new Set();
};

export const addReadPostId = (postId: number): void => {
  try {
    const readIds = getReadPostIds();
    readIds.add(postId);
    localStorage.setItem(READ_POSTS_KEY, JSON.stringify(Array.from(readIds)));
  } catch (error) {
    console.error('Error writing to localStorage:', error);
  }
};

export const clearReadPostIds = (): void => {
  try {
    localStorage.removeItem(READ_POSTS_KEY);
  } catch (error) {
    console.error('Error clearing localStorage:', error);
  }
};