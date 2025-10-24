const Planet = require("../models/planets.js")

// app.get("/planets", async(req,res)=>{
//     const allPlanets= await Planet.find();
//     res.render('planets/index.ejs', {planets: allPlanets})
//     })

const index = async(req,res)=>{
    const placedPlanets = await Planet.find();
    res.render('Planets/index.ejs', {planets: placedPlanets});
};

const show = async(req,res)=>{
    const placedPlanet=await Planet.findById(req.params.planetId)
    res.render('Planets/show.ejs', {planets: placedPlanet})
}

const deletePlanet = async (req, res)=> {
    await Planet.findByIdAndDelete(req.params.planetId)
    res.redirect("/planets")
  }

const getEditForm = async (req, res) => {
    const placedPlanet = await Planet.findById(req.params.planetId);
    console.log(placedPlanet);
    res.render("planets/edit.ejs", {planet: placedPlanet});
  }

const getNewForm = (req, res)=>{
    res.render("planets/new.ejs")
  }

const create = async (req,res) => {
      console.log(req.body)
        await Planet.create(req.body);
      res.redirect("/planets")
    }


const edit = async (req, res) => {
        await Planet.findByIdAndUpdate(req.params.planetId, req.body);
        res.redirect(`/planets/${req.params.planetId}`);
      }

    
      module.exports = {
        index,
        show,
        deletePlanet,
        getEditForm,
        getNewForm,
        edit,
        create
      }