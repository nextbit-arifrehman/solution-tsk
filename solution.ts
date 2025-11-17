
function formatValue(value: string | number | boolean): string | number | boolean {
  if (typeof value === "string") {
    return value.toUpperCase();
  }

  if (typeof value === "number") {
    return value * 10;
  }

  return value ? false : true;
}


function getLength(value: string | any[]): number {
  const isString = typeof value === "string";
  const isArray = Array.isArray(value);

  if (isString) {
    return value.length;
  }

  if (isArray) {
    return value.length;
  }

  return 0;
}


class Person {
  name: string;
  age: number;

  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }

  getDetails(): string {
    const formattedName = this.name;
    const formattedAge = this.age;
    return `Name: ${formattedName}, Age: ${formattedAge}`;
  }
}


type RatedItem = { title: string; rating: number };

function filterByRating(items: RatedItem[]): RatedItem[] {
  const filtered: RatedItem[] = [];

  for (let i = 0; i < items.length; i++) {
    if (items[i].rating >= 4) {
      filtered.push(items[i]);
    }
  }

  return filtered;
}


type UserType = {
  id: number;
  name: string;
  email: string;
  isActive: boolean;
};

function filterActiveUsers(users: UserType[]): UserType[] {
  const activeList: UserType[] = [];

  for (const user of users) {
    if (user.isActive === true) {
      activeList.push(user);
    }
  }

  return activeList;
}


interface Book {
  title: string;
  author: string;
  publishedYear: number;
  isAvailable: boolean;
}

function printBookDetails(book: Book): void {
  const availableText = book.isAvailable ? "Yes" : "No";
  const line =
    `Title: ${book.title}, Author: ${book.author}, ` +
    `Published: ${book.publishedYear}, Available: ${availableText}`;

  console.log(line);
}

function getUniqueValues(
  a: (string | number)[],
  b: (string | number)[]
): (string | number)[] {
  const combined = [...a, ...b];
  const uniques: (string | number)[] = [];

  for (let i = 0; i < combined.length; i++) {
    let alreadyIn = false;

    for (let j = 0; j < uniques.length; j++) {
      if (uniques[j] === combined[i]) {
        alreadyIn = true;
        break;
      }
    }

    if (!alreadyIn) {
      uniques.push(combined[i]);
    }
  }

  return uniques;
}


type ProductType = {
  name: string;
  price: number;
  quantity: number;
  discount?: number;
};

function calculateTotalPrice(products: ProductType[]): number {
  if (products.length === 0) return 0;

  let total = 0;

  for (const product of products) {
    const productCost = product.price * product.quantity;

    if (product.discount !== undefined) {
      const reduced = productCost - (productCost * product.discount) / 100;
      total += reduced;
    } else {
      total += productCost;
    }
  }

  return total;
}
