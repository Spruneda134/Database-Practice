const express = require('express');
const path = require('path');
const sqlite3 = require('sqlite3');
const { open } = require('sqlite');

PORT=8080;

let db;
(async () => {
    db = await open({
    filename: 'addresses.sqlite',
    driver: sqlite3.Database
});
})();
console.log("DB is: ");
console.log(db);

const data = [
    {first_name: "tim", last_name: "sugar"},
    {first_name: "tim", last_name: "EDVwvwevwe"},
];

app = express();
app.use(express.static(path.join(__dirname, 'static')));
app.use(express.urlencoded({extended: false}));
app.use(express.json());
app.set('view engine', 'ejs');


app.get('/everyone', async (req, res) => {

    // select to get the data
    console.log("handling route: ");
    console.log(db);

    const people = await db.all('SELECT * FROM person');
    console.log(people);

    //split the numbers up into the correct person objects
    for (let person of people){
        // person.numbers = [];
        person.numbers = await db.all('SELECT * FROM phone_number WHERE person_id = ?', [person.id]);
        // console.log(numbers);

        // for (let number of numbers){
        //     if(number.person_id === person.id){
        //         person.numbers.push(number);
        //     }
        // }
    }

    console.log(people);

    res.render('addresses', {
        people: people
    });

});




app.listen(PORT, () => console.log(`Server listening on port ${PORT}`));
console.log("listening, DB is: ");
console.log(db);