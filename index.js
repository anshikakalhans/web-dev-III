import express from "express";
const app = express();
import { packages } from "./data/tour.js";

app.get("/",(req,res)=>{
    res.send("Hello world")
})

app.get("/packages",(req,res)=>{
    res.json(packages);
})

app.get("/packages/destination/destination",(req,res)=>{
    const destination =req.query.destination;
    const result  = packages.filter((pkg) => pkg.destination === destination);
    res.json(result);
})

app.get("/packages/:id",(req,res)=>{
    const packageId = parseInt(req.params.id);
    const selectedPackage = packages.find(item => item.id === packageId);

    if(!selectedPackage){
        return res.status(404).json({
            message : "Packages not found"
        });
    }
    res.json(selectedPackage);

})


app.listen(3000,()=>{
    console.log("Server is running on 3000");
})