const express = require('express')

const app = express()
app.use(express.json());


const cards = [];

app.post('/cards', (req, res) => {
    cards.push(req.body)

    res.status(201).json({
        message: "card created!"
    })
})

app.get('/cards', (req, res) => {
    console.log(req.body)
    res.status(200).json({
        message: "card fetched!",
        card: cards
    })
})

app.delete('/cards/:index', (req, res) => {
    const idx = req.params.index;

    if (!cards[idx]) {
        res.status(404).json({
            message: "card not found!"
        })
    } else {
        // delete (cards[idx]) // ye dlt krdega lekin uske jgh null chodh dega

        cards.splice(idx, 2)// won't give null 
        res.status(200).json({
            message: "card deleted!"
        })
    }
})

app.patch('/cards/:index', (req, res) => {
    const id = req.params.index;

    if (!cards[id]) {
        res.status(404).json({
            message: "card not found"
        })
        return
    }
    const title = req.body.title
    cards[id].title = title;

    res.status(200).json({
        message: "card title updated successfully!"
    })


})
module.exports = app;