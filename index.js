import express from "express"
import axios from "axios"

const app= express();

const port=3000;
app.use(express.static("public"))
app.get("/",async (req,res)=>{
    const result= await axios.get("https://yurippe.vercel.app/api/quotes?random=1&show=naruto")
    
    res.render("index.ejs",
        {
        data:result.data[0].quote,
        by:result.data[0].character}
    )
})





app.listen(port,(req,res)=>{
    console.log(`Server is listening on port ${port}`)
})