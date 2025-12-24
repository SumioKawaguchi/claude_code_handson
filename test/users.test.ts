import { getUserById, fetchUserData } from '../src/users';

describe('getUserById', () => {
  it('ユーザーが見つかった場合、ユーザーを返す', () => {
    const user = getUserById(1);
    expect(user?.name).toBe('松田');
  });

  it('ユーザーが見つからない場合、undefinedを返す', () => {
    const user = getUserById(999);
    expect(user).toBeUndefined();
  });
});

describe('fetchUserData', () => {
  it('ユーザーが見つかった場合、コールバックでユーザーを返す', (done) => {
    fetchUserData(1, (error, user) => {
      expect(user?.name).toBe('松田');
      done();
    });
  });

  it('ユーザーが見つからない場合、コールバックでエラーを返す', (done) => {
    fetchUserData(999, (error, user) => {
      expect(error?.message).toBe('User not found');
      done();
    });
  });
});

// ハンズオン課題: getAllUsers のテストを追加
// describe('getAllUsers', () => {
//   it('全ユーザーを配列で返す', () => {
//     ...
//   });
// });
