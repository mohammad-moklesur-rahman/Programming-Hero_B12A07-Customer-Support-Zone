# <a href="https://b12a07-ticket-system.netlify.app/">Live Link</a>

### Using react, tailwindcss, daisyui and react-toastify.

## 1. What is JSX, and why is it used?

Answer: JSX হলো JavaScript XML। এটি React এর জন্য একটি syntax extension যা JavaScript এর ভেতরে HTML এর মতো কোড লিখতে সাহায্য করে। এর মাধ্যমে কোড লেখা সহজ হয়, পড়তে সুবিধা হয় এবং dynamic data সহজে ব্যবহার করা যায়।

## 2. What is the difference between State and Props?

Answer: React এ State এবং Props দুটোই data ম্যানেজ করার জন্য ব্যবহার করা হয়, কিন্তু এগুলোর কাজ ও ব্যবহার আলাদা। এক component থেকে অন্য component এ data পাঠাতে Props ব্যবহার করা হয়। Props এর ভ্যালু পরিবর্তন করা যায় না। অর্থাৎ Props একবার সেট করা হলে সেটা component এর ভেতর থেকে modify করা যায় না।

State আবার Component এর ভিতরে data ম্যানেজ করার জন্য ব্যবহৃত হয়। State component এর ভেতরে পরিবর্তন করা যায় useState বা setState দিয়ে। State সাধারণত এমন data ধরে রাখে যা সময়ের সাথে পরিবর্তন হতে পারে।

## 3. What is the useState hook, and how does it work?

Answer: useState হলো React এর একটি Hook, যা কোনো functional component এর মধ্যে state অর্থাৎ ডাটা সংরক্ষণ করে রাখার জন্য ব্যবহার করা হয়। আরও সহজভাবে বললে এটি dynamic data/manage করার জন্য ব্যবহার হয়, যেটা UI কে ইন্টারেক্টিভ করে তোলে। useState সাধারণত যেভাবে কাজ করে, এটি component এর ভেতরে state variable তৈরি করে। সেই variable এর মান (value) update করার জন্য একটি function দেয়। আর যখন state update হয়, তখন component আবার render হয় এবং UI তে নতুন মান দেখা যায়।

## 4. How can you share state between components in React?

Answer: React এ state শেয়ার করা মানে হলো এক কম্পোনেন্টের ডাটা (state) আরেকটা কম্পোনেন্টেও ব্যবহার করা। যেহেতু React এ ডাটা সাধারণত unidirectional অর্থাৎ উপরে থেকে নিচে যায় তাই state শেয়ার করার কিছু নিয়ম আছে। আমরা Lifting State Up টেকনিক ব্যবহার করে state শেয়ার করতে পারি। অর্থাৎ যদি দুইটা কম্পোনেন্টে একই ডাটা দরকার হয়, তবে সেই ডাটা তাদের common parent component এ state আকারে রাখতে হয়, তারপর props হিসেবে child দের কাছে পাঠাতে হয়।

## 5. How is event handling done in React?

Answer: React এ event handling করা হয় অনেকটা JavaScript এর event এর মতো, তবে এখানে কিছু ভিন্ন নিয়ম আছে। ১. HTML এ আমরা event লিখি ছোট হাতের অক্ষরে, কিন্তু React এ camelCase ব্যবহার করতে হয়। ২. HTML এ আমরা string আকারে function লিখি। React এ function কে সরাসরি {} এর মধ্যে দিতে হয়। ৩. আবার, যদি আমরা event এ কোনো parameter পাঠাতে চাই, তাহলে সরাসরি function call করলে সাথে সাথে execute হয়ে যাবে। এজন্য আমরা arrow function ব্যবহার করি।
