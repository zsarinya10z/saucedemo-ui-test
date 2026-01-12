import { users } from '../test-data/users';

await loginPage.login(
  users.standardUser.username,
  users.standardUser.password
);

export const users = {
  standardUser: {
    username: 'standard_user',
    password: 'secret_sauce'
  },
  lockedOutUser: {
    username: 'locked_out_user',
    password: 'secret_sauce'
  },
  invalidUser: {
    username: 'standard_user',
    password: 'wrong_password'
  }
};
