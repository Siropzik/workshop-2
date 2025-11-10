import { add, capitalize, formatNumber, groupBy, type User } from './index';

console.log('sum:', add(2, 3));
console.log('capitalize:', capitalize('hello'));
console.log('format:', formatNumber(123.456, { precision: 2 }));

const users: User[] = [
  { id: 1, name: 'Alice' },
  { id: 2, name: 'Bob' },
];

// НАВМИСНА ПОМИЛКА: ключа "age" у User немає
// повинна зʼявитися помилка типів
console.log('group ok:', groupBy(users, 'name'));
