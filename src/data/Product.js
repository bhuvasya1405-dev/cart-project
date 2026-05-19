import j1 from "../assets/jersey/j1.png";
import j2 from "../assets/jersey/j2.png";
import j3 from "../assets/jersey/j3.png";
import j4 from "../assets/jersey/j4.png";
import j5 from "../assets/jersey/j5.png";
import j6 from "../assets/jersey/j6.png";

import bb1 from "../assets/ball/bb1.png";
import bb2 from "../assets/ball/bb2.png";
import bb3 from "../assets/ball/bb3.png";
import bb4 from "../assets/ball/bb4.png";


import b1 from "../assets/bat/b1.png";
import b2 from "../assets/bat/b2.png";
import b3 from "../assets/bat/b3.png";
import b4 from "../assets/bat/b4.png";


import ck1 from "../assets/cricketkit/ck1.png";
import ck2 from "../assets/cricketkit/ck2.png";
import ck3 from "../assets/cricketkit/ck3.png";
import ck4 from "../assets/cricketkit/ck4.png";


const jerseys = [j1, j2, j3, j4, j5, j6];
const jerseyNames = [
  "RCB Official Jersey",
  "MI Official Jersey",
  "CSK Official Jersey",
  "SRH Official Jersey",
  "DC Official Jersey",
  "KKR Official Jersey",

]
const balls = [bb1, bb2, bb3, bb4];
const ballNames = [
  "White Leather Match Ball",
  "Red Cricket Ball (Test)",
  "Pink Day-Night Ball",
  "Soft Practice Tennis Ball"
];

const bats = [b1, b2, b3, b4];
const batNames = [
  "English Willow Bat",
  "Kashmir Willow Bat",
  "T20 Power Bat",
  "Lightweight Practice Bat"
];

const cricketkits= [ck1, ck2, ck3, ck4];
const kitNames = [
  "Full Cricket Kit Set",
  "Training Kit Pack",
  "Junior Cricket Kit",
  "Professional Match Kit"
];


const jerseyProducts = jerseys.map((img, i) => ({
  id: i + 1,
  name: jerseyNames[i],
  price: 999 + i * 50,
  category: "Jersey",
  size: "M",
  img
}));

const ballProducts = balls.map((img, i) => ({
  id: i + 10,
  name: ballNames[i],
  price: 499 + i * 20,
  category: "Balls",
  img
}));

const batProducts = bats.map((img, i) => ({
  id: i + 20,
  name: batNames[i],
  price: 1999 + i * 100,
  category: "Bats",
  img
}));

const cricketkitProducts = cricketkits.map((img, i) => ({
  id: i + 30,
  name: kitNames[i],
  price: 599 + i * 10,
  category: "cricketkits",
  img
}));

export const products = [
  ...jerseyProducts,
  ...ballProducts,
  ...batProducts,
  ...cricketkitProducts
];
   