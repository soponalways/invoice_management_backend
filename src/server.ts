import express, { Application } from 'express'
import config from './config/index.js'
const app: Application = express()

app.get('/', (req, res) => {
    res.send({ message: 'Hello World!', port: config.port })
})

app.listen(config.port, () => {
    console.log(`Example app listening on port ${config.port}`)
})
