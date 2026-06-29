import { assetPath } from '../utils/assets.js';

const facultyData = [
  {
    name: 'Ms. Anita H. Chaudhari',
    designation: 'Principal',
    photo: '/faculty/Anita-Chaudhari.png',
  },
  {
    name: 'Mr. Amrut Dashrath Koli',
    designation: 'Clerk',
    photo: '/faculty/amrut-koli.jpeg',
  },
  {
    name: 'Ms. Bhagyashri Shantaram Pawar',
    designation: 'Teacher',
    photo: '/faculty/bhagyashri-pawar.jpeg',
  },
  {
    name: 'Ms. Bharati Kishor Chaudhari',
    designation: 'Teacher',
    photo: '/faculty/bharati-chaudhari.jpeg',
  },
  {
    name: 'Ms. Chandani Mukesh Chaudhari',
    designation: 'Teacher',
    photo: '/faculty/chandani-chuadhari.jpeg',
  },
  {
    name: 'Mr. Chetan Subhash Sangale',
    designation: 'Teacher',
    photo: '/faculty/chetan-sangale.jpeg',
  },
  {
    name: 'Ms. Devyani Bhima Patil',
    designation: 'Teacher',
    photo: '/faculty/devyani-patil.jpeg',
  },
  {
    name: 'Ms. Dolly R. Alkari',
    designation: 'Co-Ordinator',
    photo: '/faculty/dolly-rajput.jpeg',
  },
  {
    name: 'Ms. Harshada Harishchandra Lohar',
    designation: 'Teacher',
    photo: '/faculty/harshada-lohar.jpeg',
  },
  {
    name: 'Ms. Harshada Ishwar Patil',
    designation: 'Teacher',
    photo: '/faculty/harshada-patil.jpeg',
  },
  {
    name: 'Ms. Jyoti Sainath Patil',
    designation: 'Teacher',
    photo: '/faculty/jyoti-patil.jpeg',
  },
  {
    name: 'Ms. Kavita Ramesh Lohar',
    designation: 'Teacher',
    photo: '/faculty/kavita-lohar.jpeg',
  },
  {
    name: 'Ms. Kirti Girish Kshirsagar',
    designation: 'Teacher',
    photo: '/faculty/kirti-kshirsagar.jpeg',
  },
  {
    name: 'Ms. Manisha Pandurang Mali',
    designation: 'Teacher',
    photo: '/faculty/manisha-mali.jpeg',
  },
  {
    name: 'Ms. Manjiri Jitendra Sharma',
    designation: 'Teacher',
    photo: '/faculty/manjiri-sharma.jpeg',
  },
  {
    name: 'Ms. Nishaben Bharatbhai Patel',
    designation: 'Teacher',
    photo: '/faculty/nisha-patel.jpeg',
  },
  {
    name: 'Ms. Nishigandha Khushal Patil',
    designation: 'Teacher',
    photo: '/faculty/nishigandha.jpeg',
  },
  {
    name: 'Mr. Nitin Raman Patil',
    designation: 'Supervisor',
    photo: '/faculty/nitin-patil.jpeg',
  },
  {
    name: 'Ms. Priti Kishanbhai Valvi',
    designation: 'Teacher',
    photo: '/faculty/priti-valvi.jpeg',
  },
  {
    name: 'Mr. Rahul Rajendra Patil',
    designation: 'Teacher',
    photo: '/faculty/rahul-patil.jpeg',
  },
  {
    name: 'Mr. Ramkrushna Gulab Alkari',
    designation: 'Supervisor',
    photo: '/faculty/ramkrushna-alkari.jpeg',
  },
  {
    name: 'Ms. Ruchita Anil Mali',
    designation: 'Teacher',
    photo: '/faculty/ruchita-mali.jpeg',
  },
  {
    name: 'Mr. Sachin Bhagwat Gadilohar',
    designation: 'Teacher',
    photo: '/faculty/sachin-gadilohar.jpeg',
  },
  {
    name: 'Ms. Sarla Ganesh Patel',
    designation: 'Teacher',
    photo: '/faculty/sarala-patel.jpeg',
  },
  {
    name: 'Mr. Shrikant Vasant Pawar',
    designation: 'Teacher',
    photo: '/faculty/shrikant-pawar.jpeg',
  },
  {
    name: 'Ms. Sneha Sachin Patil',
    designation: 'Teacher',
    photo: '/faculty/sneha-patil.jpeg',
  },
  {
    name: 'Mr. Sultan Hanif Dhobi',
    designation: 'Teacher',
    photo: '/faculty/sultan-dhobi.jpeg',
  },
  {
    name: 'Ms. Sunita Nirank Patil',
    designation: 'Teacher',
    photo: '/faculty/sunita-patil.jpeg',
  },
  {
    name: 'Ms. Vaishali Sanjay Patil',
    designation: 'Teacher',
    photo: '/faculty/vaishali-patil.jpeg',
  },
  {
    name: 'Ms. Vandana Roshan Chavan',
    designation: 'Teacher',
    photo: '/faculty/vandana-chauhan.jpeg',
  },
  {
    name: 'Mr. Vijay Shaligram More',
    designation: 'Teacher',
    photo: '/faculty/vijay-more.jpeg',
  },
  {
    name: 'Mr. Vipin Motilal Bhavsar',
    designation: 'Teacher',
    photo: '/faculty/vipin-bhavsar.jpeg',
  },
  {
    name: 'Ms. Yogeshwari Shailesh Chitte',
    designation: 'Teacher',
    photo: '/faculty/yogeshwari-chitte.jpeg',
  },
];

export const faculty = facultyData.map((member) => ({
  ...member,
  photo: assetPath(member.photo),
}));
