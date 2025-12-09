import path from "path";
import fs from "fs";
import os from "os";
import events from "events";
import { fileURLToPath } from "url";

// Question 1
// const file = fileURLToPath(import.meta.url);
// const dir = path.dirname(file);
// console.log({ File: file, Dir: dir });

// Question 2
// console.log(path.basename("/user/files/report.pdf"));

// Question 3

// const obj = { dir: "/folder", name: "app", ext: ".js" };
// console.log(path.join(obj.dir, obj.name + obj.ext));

// Question 4
// console.log(path.extname("/docs/readme.txt"));

// Question 5
// const p = path.parse("/home/app/main.js");
// console.log({ Name: p.name, Ext: p.ext });

// Question 6
// console.log(path.isAbsolute("C:/Windows/System32"));

// Question 7
// console.log(path.join("src", "components", "App.js"));

// Question 8
// console.log(path.resolve("./main.js"));

// Question 9
// console.log(path.join("/folder1", "folder2/file.txt"));

// Question 10
// fs.unlink("./deleteMe.txt", (err) => {
//   if (err) console.log("File not found");
//   else console.log("deleteMe.txt is deleted");
// });       //It deleted the text file i created u can try byt name it deleteMe.txt 

// Question 11
// try {
//   fs.mkdirSync("./newFolder");
//   console.log("Success");
// } catch {
//   console.log("Folder already exists");
// }

// Question 12
// const emitter1 = new events.EventEmitter();
// emitter1.on("start", () => console.log("Welcome!"));
// emitter1.emit("start");

// Question 13
// const emitter2 = new events.EventEmitter();
// emitter2.on("login", (name) => console.log("User logged in:", name));
// emitter2.emit("login", "Ahmed");

// Question 14
// try {
//   const text = fs.readFileSync("./notes.txt", "utf8");
//   console.log("the file content =>", text);
// } catch {
//   console.log("notes.txt not found");
// }

// Question 15
// fs.writeFile("./async.txt", "Async save", (err) => {
//   if (err) console.log(err);
// });

// Question 16
// console.log(fs.existsSync("./notes.txt"));

// Question 17
// console.log({ Arch: os.arch() , Platform: os.platform() });
