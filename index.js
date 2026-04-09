const express = require('express');
const app = express();
const db = require('./utils/db-connection');
const userModel = require('./models/Users');
const cors = require('cors');

const port = 3000;
const userRoutes = require('./routes/userRoutes');

app.use(express.json());
app.use(cors());

app.use("/users",userRoutes);

db.sync({force:false}).then(()=>{
    app.listen(port,()=>{
        console.log("Server is Up and Running on port",port);
    })
}).catch(err=>{
    console.log(err);
})
