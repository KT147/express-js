import express from "express";
import { dirname } from "path";
import { fileURLToPath } from "url";
const _dirname = dirname(fileURLToPath(import.meta.url));
import bodyParser from "body-parser";

const app = express();
const port = 3000;

app.use(bodyParser.urlencoded({extended: true}));

app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
  res.sendFile(_dirname + "/public/index.html")
});

app.post('/submit', (req, res) => {
  res.send("<b>Your Band name is: </b>" + req.body.street + req.body.pet);
});

app.listen(port, () => {
  console.log(`Listening on port ${port}`);
});
