export interface StoredRoast {
  name: string;
  keyword: string;
  roast: {
    title: string;
    roast: string;
    truth: string;
    whyPeopleLikeYou: string;
    oneLiner: string;
  };
  timestamp: number;
  isFriend: boolean;
}

const STORAGE_KEY = 'roastme_last_roast';

export function saveRoast(data: StoredRoast): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (e) {
    console.warn('Failed to save roast:', e);
  }
}

export function getStoredRoast(): StoredRoast | null {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : null;
  } catch (e) {
    console.warn('Failed to retrieve roast:', e);
    return null;
  }
}

export function clearStoredRoast(): void {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (e) {
    console.warn('Failed to clear roast:', e);
  }
}