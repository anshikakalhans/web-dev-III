// import cities from "./data.js";
// console.log(cities);

import fs from "fs";
fs.writeFileSync("./test.txt","Hello World");

import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const filename = path.join(__dirname,"data","test.txt");
console.log(filename);

import os from "os";
const userInfo = os.userInfo();
const freeMemory = os.freemem();
const totalMemory = os.totalmem();
const uptime = os.uptime();

console.log("User Info:" ,userInfo);
console.log("Free Memory:" ,freeMemory);
console.log("Total Memory:" ,totalMemory);
console.log("Up Time:" ,uptime);

import process from "process";
console.log(process.argv);

import { configDotenv } from "dotenv";
configDotenv();
console.log(process.env.PORT);