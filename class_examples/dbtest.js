const  sqlite3 = require('sqlite3');
const { open }  = require('sqlite');

console.log("b4 connect");
(async () =>
{
const db = await open({
    filename: 'addresses.sqlite',
    driver: sqlite3.Database
})
console.log(db);

const result = await db.all('SELECT * FROM person');
console.log(result);

const newName = "b";
const id = 1;

await db.run("UPDATE person SET last_name = ? WHERE id = ?", [newName, id]);

const result2 = await db.all('SELECT * FROM person');
console.log(result2);

})();

console.log("after connect");