// ======= Level 1: typeof =======

// 1. შექმენი ცვლადი რიცხვით და შეამოწმე typeof.
let x;
x = "20";
let y;
y = 20;

console.log(x + y);
console.log(typeof x);

// 2. შექმენი ცვლადი ტექსტით და შეამოწმე typeof.

let name = "Salome";
let lastName = "Neparidze"
let age = "30";

console.log("My name is", name, "My last Name is", lastName, "My age is", age);

// 3. შექმენი ცვლადი true/false-ით და შეამოწმე typeof.

console.log(10>20);

// 4. შექმენი ცვლადი null-ით და შეამოწმე typeof. რას მიიღებ?

let adress = null;

console.log(adress);

console.log(typeof adress);

// 5. შექმენი ობიექტი (მაგ: მანქანა) და შეამოწმე typeof.

let car ={
    model: "Fiat",
    Year: "2017",
    color: "White",
};

console.log(car)

// 6. შექმენი მასივი და შეამოწმე typeof.

let people = ["Salome", "Ako", "Noa"];

console.log(typeof people);


// ======= Level 2: შედარებები =======

// 7. შექმენი ორი ცვლადი: ერთი რიცხვი, მეორე იგივე რიცხვი სტრინგში. შეადარე == და ===.
let a = 10;
let b = "10";

console.log(a == b);


let a = 10;
let b = "20";

console.log(a == b);


// 8. შექმენი ორი ერთნაირი მასივი და შეადარე ისინი == და === ოპერატორებით.

let test = ["me", "shen", "chven"];

let test2 = ["me", "shen", "chven"];

console.log(test == test2);

// 9. შექმენი ორი განსხვავებული რიცხვი და შეამოწმე >, <, >=, <= შედეგები.

let a = 3;
let b = 6;

console.log(a>=6);

// 10. შექმენი ცვლადი age = 18. შეამოწმე age >= 18? რა გამოიტანს?

let age = 18;

console.log(age>=18);


// ======= Level 3: არითმეტიკა =======

// 11. ორი რიცხვით გამოთვალე +, -, *, / შედეგები.

let a = 20;

let b = 20;

console.log(a + b);

let a = 20;

let b = 20;
console.log(a - b);

let a = 20;

let b = 20;
console.log(a * b);

let a = 20;

let b = 20;
console.log(a / b);

// 12. გამოთვალე ნაშთი (მაგ: 7 % 2).

let sev = 7;
let two = 2;

console.log(sev % two);

// 13. შექმენი counter და გამოიყენე counter++, რამდენჯერმე შეამოწმე მნიშვნელობა.

let counter; 

console.log(counter++);

// 14. სცადე რიცხვის და ტექსტის ერთმანეთზე დამატება. რა შედეგს იღებ?

let text = "Hi";
let number = 50;

console.log(text + number);


// ======= Level 4: ლოგიკური ოპერატორები =======

// 15. შექმენი ორი ცვლადი: isSunny და isWarm (true/false).

let isSunny = true;
let isWarm = false;

console.log(isSunny);
console.log(isWarm);  

console.log(typeof isSunny);

// შეამოწმე &&, || და ! ოპერატორებით შედეგები.

let a = true;
let b = false;

console.log(a && b);

console.log(a||b);

console.log(!a);
console.log(!b);

// 16. შექმენი age და დაბეჭდე „სრულწლოვანი“ თუ >=18, ხოლო „არასრულწლოვანი“ თუ ნაკლებია.

let age = 18;
 if (age>= 18) {console.log} ("სრულწლოვანი");
else {console.log} ("არასრულწლოვანი");

// ======= Level 5: მასივები =======

// 17. შექმენი fruits მასივი მინიმუმ 3 ელემენტით. დაბეჭდე პირველი და ბოლო.

let fruit = ['orange', 'apple', 'mango'];

let lastIndex = fruit.length - 1;

console.log(fruit[lastIndex]);

console.log(fruit[0]);
console.log(fruit.length);


// 18. გამოიყენე .push() ახალი ელემენტის დასამატებლად და .pop() წასაშლელად.

let add = [5, 10, 20, 30, 40, 50];
numbers.push(100);
console.log(add);

let names = ["lasha", "noa", "salome"];
names.pop();
console.log(names);

// 19. შექმენი numbers მასივი და დაბეჭდე length.

let numbers = [ 1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
console.log(numbers.length);


// 20. შექმენი მასივი შერეული ტიპებით (რიცხვი, ტექსტი, მასივი შიგნით) და მიიღე შიგნით მყოფი მნიშვნელობა.

let mixed = [1, 2, 3, 4, 5, ["Salome", "Ako"], ["Noah", 13, 19]];
console.log(mixed.length);

console.log(mixed[6][0]);



// ======= Level 6: ობიექტები =======

// 21. შექმენი person ობიექტი სახელით, ასაკით და სტატუსით (isStudent).
// 22. person ობიექტიდან გამოიტანე name და age ორნაირად: წერტილით და ფრჩხილებით.
let person = {
    year: 30,
    name:"sako",
    status:"isStudent",
    color:'black', 
    mood: "tierd",

}

console.log(person.name);
console.log(person['year']);

// 23. შექმენი students მასივი, სადაც იქნება ობიექტები მინიმუმ 2 სტუდენტით. გამოიტანე თითოეულის სახელი.

let students = [

    {   name:"nino",
        age: 50,
        type:'goodPerson',
    },

   {
        name: "mari",
        age: 20,
        type:"bad",
    }
];

    console.log(students[1].name);
    console.log(students[0].name);

    console.log(students[0].type);
    console.log(students[1].type);

// 24. შექმენი car ობიექტი (brand, model, year) და შეამოწმე typeof year === "number".

let car ={
    brand: "fiat",
    model: "cabrio",
    year: 2017,
 };

console.log(typeof car.year === "number");

// 25. შექმენი ობიექტი address (ქალაქი, ქუჩა, სახლის ნომერი) და დაბეჭდე ყველა მნიშვნელობა.

let adresses = {
    city:"tbilisi",
    street: "vake",
    homeNUmber: 25,
};

console.log(adresses);


// ======= Bonus Level =======

// 26. რა გამოვა: "7" + 3 ?
// 27. რა გამოვა: "7" - 3 ?
// 28. შექმენი ცვლადი = "10". გამოიყენე Number() და parseInt() რომ დაამატო მას 5. რას მიიღებ?
// 29. შექმენი ორი ობიექტი ერთი და იმავე მონაცემებით. შეადარე ისინი ==. რატომ მიიღო ეს შედეგი?
// 30. შექმენი ობიექტი user { name, age }. თუ ასაკი მეტია 18-ზე, console.log("სრულწლოვანი"), სხვა შემთხვევაში "არასრულწლოვანი".