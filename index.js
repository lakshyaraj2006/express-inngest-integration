import express from "express";
import { serve } from "inngest/express";
import { inngest, functions } from "./inngest/index.js";

const app = express()
const port = 3000

app.use(express.json())
app.use(express.urlencoded({ extended: true }))

app.use('/api/inngest', serve({ client: inngest, functions }));

// Invoke by a GET request to this endpoint
app.get('/api/hello', async function (req, res, next) {
    await inngest.send({
        name: "test/hello.world",
        data: {
            email: "test@gmail.com"
        }
    }).catch(err => next(err));

    res.json({message: "Event sent!"})
})

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})
