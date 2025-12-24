import { getUserById, fetchUserData } from './users';

console.log('Claude Code ハンズオン サンプルプロジェクト');
console.log('---');

const user = getUserById(1);
console.log('getUserById(1):', user);

fetchUserData(2, (error, user) => {
  if (error) {
    console.error('Error:', error.message);
  } else {
    console.log('fetchUserData(2):', user);
  }
});
