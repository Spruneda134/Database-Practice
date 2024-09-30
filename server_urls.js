const express = require('express');
const path = require('path');
const bodyParser = require('body-parser');
const sqlite3 = require('sqlite3');
const { open } = require('sqlite');

const PORT = 8080;
const static_dir = path.join(__dirname, 'static');

const app = express();
app.use(express.static(static_dir));
app.set('view engine', 'ejs');
app.use(bodyParser.urlencoded({ extended: true }));

let db;
(async () => {
    db = await open({
        filename: 'shopping.sqlite',
        driver: sqlite3.Database
    });
})();

app.get('/items', async (req, res) => {
    const items = await db.all('SELECT * FROM item');
    res.render('items', { items });

});

app.get('/item_view/:id', async (req, res) => {
    const itemId = req.params.id;

    const item = await db.get('SELECT * FROM item WHERE id = ?', [itemId]);
    const reviews = await db.all('SELECT * FROM review WHERE item_id = ?', [itemId]);

    res.render('item_view', {
        item,
        reviews,
        error: null
    });
});

app.post('/item_view/:id', async (req, res) => {
    const ite3 = req.params.id;
    const name = req.body.name;
    const rev = req.body.number;

    if (!name || !rev) {
        const item = await db.get('SELECT * FROM item WHERE id = ?', [ite3]);
        const reviews = await db.all('SELECT * FROM review WHERE item_id = ?', [ite3]);
        res.render('item_view', {
            item,
            reviews,
            error: 'bad input lol.'
        });
    }else {
        await db.run('INSERT INTO review (name, revtext, item_id) VALUES (?, ?, ?)', [name, rev, ite3]);
        res.redirect(`/item_view/${ite3}`);
    }
});

app.listen(PORT, () => console.log(`Server listening on port ${PORT}`));
