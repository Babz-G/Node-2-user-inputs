const myName = process.argv[2]; //aka argumant variable
console.log("test", process.argv);
console.log(process.argv[4]);

if (myName) {
  console.log(`Greetings, ${myName}!`);
} else {
  console.log("Hello, world!");
}
