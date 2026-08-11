const express = require("express")
const path = require("path")
const port_num = 80
const app = express()
app.use(express.text())
app.get("/",function(request,response){
    // console.log(__dirname)
    // console.log(path.join(__dirname,"index.html"))
    response.sendFile(path.join(__dirname,"landing.html"))
})

app.get("/expense",
    function(request,response){
    response.sendFile(path.join(__dirname,"index.html"))
}
)

app.listen(port_num,function(){
    console.log("Started Server")
})
