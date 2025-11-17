*What are some differences between interfaces and types in TypeScript?

interface এবং type উভয়ই ডেটার ধরন বা স্ট্রাকচার সংজ্ঞায়িত করে, কিন্তু তাদের ব্যবহার এবং ক্ষমতা কিছুটা আলাদা।

TypeScript-এ Interface এবং Type এর পার্থক্য:

১. উদ্দেশ্য ও ব্যবহার

Interface: মূলত অবজেক্ট বা ক্লাসের কাঠামো নির্ধারণের জন্য। যেমন, কোন অবজেক্টে কোন প্রপার্টি থাকবে তা ঠিক করতে।

Type: শুধু অবজেক্ট নয়, primitive টাইপ, union, intersection বা ফাংশনের টাইপও সংজ্ঞায়িত করতে পারে।

২. Merge করা যায় কি না

Interface একাধিকবার ডিফাইন করলে স্বয়ংক্রিয়ভাবে একত্রিত হয়ে যায়।

Type একবার ডিফাইন হয়ে গেলে পুনরায় ব্যবহার করা যায় না।

৩. Union এবং Intersection সমর্থন

Type দিয়ে সহজেই union বা intersection টাইপ তৈরি করা যায়।

Interface সরাসরি union টাইপের জন্য ব্যবহার করা যায় না।

৪. ক্লাসের সাথে সম্পর্ক

Interface ক্লাসে implements করে ব্যবহার করা যায়।

Type সরাসরি ক্লাসে implements করা যায় না।

Example:

interface Person {
  name: string;
  age: number;
}

type Employee = {
  name: string;
  salary: number;
};

*Provide an example of using union and intersection types in TypeScript.

Union Type:Union টাইপ এমন একটি টাইপ যা একটি ভেরিয়েবলকে একাধিক সম্ভাব্য টাইপের মান নিতে দেয়। সহজভাবে বললে, এটি OR gate এর মতো কাজ করে।

Example:
type ID = string | number;

let userId: ID;

userId = 202;     
userId = "X100";   
// userId = true;  


Use example:

function showId(id: string | number) {
  console.log(`yourid: ${id}`);
}

showId(101);      
showId("B205");  

Exp:এখানে আমরা সহজেই একটি ফাংশনকে একাধিক ধরনের ইনপুট গ্রহণযোগ্য করতে পেরেছি।


Intersection Type:Intersection টাইপ এমন একটি টাইপ যা একাধিক টাইপের সব প্রপার্টি একত্রিত করে। এটি AND gate এর মতো কাজ করে।

Example: 
type Person = {
  name: string;
  age: number;
};

type Employee = {
  employeeId: string;
  department: string;
};

type EmployeePerson = Person & Employee;

const emp: EmployeePerson = {
  name: "Rahim",
  age: 30,
  employeeId: "E202",
  department: "IT"
};

console.log(emp);

Exp:এখানে EmployeePerson টাইপে Person এবং Employee উভয়র বৈশিষ্ট্যই থাকা বাধ্যতামূলক।এটি কাজে লাগে যখন আমরা একটি অবজেক্টকে একাধিক টাইপের সমস্ত বৈশিষ্ট্য দিয়ে নিশ্চিত করতে চাই।

Both example: | string | number | Person & Employee |