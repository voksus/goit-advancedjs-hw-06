/*
  Створіть новий тип даних, який підходить для цих двох об'єктів.
*/

type Status = 'open' | 'close';

type Details = { // альтернативний варіант: interface Details { ...}
  createAt: Date;
  updateAt: Date;
}

type Page = { // альтернативний варіант: interface Page { ...}
  title: string;
  likes: number;
  accounts: string[];
  status: Status;
  details?: Details;
}

let page1: Page;

let page2: Page;

export {};