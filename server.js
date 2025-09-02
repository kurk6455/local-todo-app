const express = require('express');
const app = express();
const cors = require('cors');
const fs = require('fs');

let serverData = [];

function loadData(req, res, next) {
    fs.readFile("D:/program/database.txt", 'utf-8', (err, data) => {
        serverData = JSON.parse(data);
    })

    next();
}
function postData(req, res) {
    let newData = JSON.stringify(serverData);
    fs.writeFile("D:/program/database.txt", newData, 'utf-8', (err) => {
        if (err) {
            console.error('Error writing file:', err);
            return;
        }
        console.log('File written successfully!');
    })
}

app.use(express.json());
app.use(cors())

app.get('/', loadData, (req, res) => {
    if(serverData){
        res.send(serverData);
    }
})

app.post('/', (req, res, next) => {
    const { id, value } = req.body;
    serverData.push({
        id: id, value: value
    })

    res.send(serverData);
    next();
}, postData)

app.delete('/', (req, res, next) => {
    const { id, value } = req.body;
    const newData = serverData.filter((item) => {
        if (item.id != id) return true;
    })
    serverData = newData;
    res.send(serverData);
    next();
}, postData)

app.put('/', (req, res, next) => {
    const { id, value } = req.body;
    serverData.forEach((item) => {
        if (item.id == id) item.value = value;
    })
    res.send(serverData);
    next();
}, postData)


app.listen(8000);