/*
  Створіть тип "Gender", використовуючи union type, 
  який може містити значення "male", "female". Створіть змінну myGender цього типу.
*/

type Gender = 'male' | 'female';

let myGender: Gender; // замінив на 'let' щоб не муляло очі нагадуванням про 'const' без присвоєного значення

export {};