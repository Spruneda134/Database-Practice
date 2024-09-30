const  sqlite3 = require('sqlite3');
const { open }  = require('sqlite');

console.log("b4 connect");
(async () =>
{
const db = await open({
    filename: 'shopping.sqlite',
    driver: sqlite3.Database
});
console.log(db);


const newName = "Really Big Chair";
const id = 3;
await db.run("UPDATE item SET name = ? WHERE id = ?", [newName, id]);
const result0 = await db.all('SELECT * FROM item');
console.log(result0);

const newName2 = "Big Chair";
const id2 = 3;
await db.run("UPDATE item SET name = ? WHERE id = ?", [newName2, id2]);


await db.run(`INSERT INTO item (name, description, image_url, cost)
        Values ('me', 'Terrible.', 'https://mightypccleaner.com/wp-content/uploads/2021/06/url-https-7181891-768x512.jpg', 100)`);
const result2 = await db.all('SELECT * FROM item');
console.log(result2);


await db.run(`DELETE FROM item WHERE id>5`);
const result3 = await db.all('SELECT * FROM item');
console.log(result3);


const revresult = await db.all('SELECT * FROM item, review WHERE item.id = review.item_id');
console.log(revresult);

})();

console.log("after connect");
