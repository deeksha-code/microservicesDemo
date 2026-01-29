const express=require("express")
const axios=require("axios")

const app=express();


app.get("/orders/:userId",async (req,res)=>{
  try {
    const userResponse=await axios.get(`http://localhost:3001/user/${req.params.userId}`)
    console.log("userResponse",userResponse);
    res.status(200).json({
        orderId:1001,
        productName:"Laptop",
        user:userResponse.data

    })
    
  } catch (error) {
    res.status(500).json({message:"user service not availbale"})
  }
})

app.listen(3002,()=>{
    console.log("server listening on port 3002")
})

