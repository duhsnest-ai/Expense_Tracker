const express = require("express")
const port_num = 80
const app = express()
app.use(express.text())
app.get("/",function(request,response){
    response.sendFile("C:/Users/DukeV-Intel-8826/OneDrive/Desktop/Duke Personalized Class/Dukes Backend Class/Expense_Tracker/index.html")
})

app.listen(port_num,function(){
    console.log("STARTED SERVER")
})
