const express = require("express")
const cors = require("cors");
const app = express()

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({extended:true}));

const PORT = process.env.PORT || 5000;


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

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
