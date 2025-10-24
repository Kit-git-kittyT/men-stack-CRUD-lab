const dotenv= require("dotenv")
dotenv.config()

const express = require("express")
const mongoose= require("mongoose")
const app =express()
const morgan = require("morgan")
const methodOverride = require("method-override")

const Planet=require("./models/planets.js")
const planetsCtrl = require("./controllers/planets.js")

//Middleware
app.use(express.urlencoded({ extended: false }));
app.use(methodOverride("_method")); 
app.use(morgan("dev"));

mongoose.connect(process.env.MONGODB_URI)

mongoose.connection.on("connected", () => {
    console.log(`Connected to MongoDB ${mongoose.connection.name}.`)
})

app.get("/", (req, res) =>{
    console.log("Landing Page")
    res.render('landingPage.ejs')
});

app.get("/planets/new",planetsCtrl.getNewForm )
app.post("/planets", planetsCtrl.create )
app.get("/planets", planetsCtrl.index);
app.get("/planets/:planetId", planetsCtrl.show )
app.delete("/planets/:planetId", planetsCtrl.deletePlanet)
app.get("/planets/:planetId/edit", planetsCtrl.getEditForm );
app.put("/planets/:planetId",planetsCtrl.edit );

app.listen(3003, ()=>{
    console.log("HM-hmh-hmhm-mmmm!")
})