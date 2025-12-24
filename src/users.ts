import { User } from './types/user';

const users: User[] = [
  { id: 1, name: '松田', email: 'k.matsuda@iimon.co.jp' },
  { id: 2, name: '保田', email: 'r.hoda@iimon.co.jp' },
  { id: 3, name: '中村', email: 'y.nakamura@iimon.co.jp' },
];

export function getUserById(id: number): User | undefined {
  return users.find(user => user.id === id);
}

// ハンズオン課題: getAllUsers関数を追加（テストファースト）
// export function getAllUsers(): User[] { ... }

// ハンズオン課題: コールバック→async/awaitに変換
export function fetchUserData(
  id: number,
  callback: (error: Error | null, user: User | null) => void
): void {
  setTimeout(() => {
    const user = getUserById(id);
    if (user) {
      callback(null, user);
    } else {
      callback(new Error('User not found'), null);
    }
  }, 100);
}
