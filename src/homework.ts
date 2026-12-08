const userName: string = "Вадим";
const userAge: number = 15;
const hasAccess: boolean = true;

console.log(`Имя: ${userName}`);
console.log(`Возраст: ${userAge}`);
console.log(`Доступ разрешён: ${hasAccess}`);

type City = { name: string; population: number; isCapital: boolean; };
const cities: City[] = [
  { name: "Москва", population: 13000000, isCapital: true },
  { name: "Санкт-Петербург", population: 5600000, isCapital: false },
  { name: "Казань", population: 1300000, isCapital: false },
];
console.log(cities[0].name, cities[1].population);

function calculateTotal(price: number, quantity: number): number { return price * quantity; }
console.log(`Общая стоимость: ${calculateTotal(750, 4)}`);