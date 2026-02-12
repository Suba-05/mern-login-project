const express = require("express")
const cors = require("cors");
const app = express()

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({extended:true}));

var email = "abcd1234@gmail.com"
var Password = 1234

app.post("/login",(req,res) =>
{
    if(req.body.Email === email && Number(req.body.password) === Password){
        res.json({success:true});
    }else{
        res.json({success:false});
    }

});

app.listen(3000, function(){
    console.log("Server Started.......")
})