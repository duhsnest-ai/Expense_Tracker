const express = require("express")
const path = require("path")
const fs = require("fs")
const cookieParser = require("cookie-parser")

const usersDbPath = "DB.json"
const port_num = 81
const app = express()


app.use(express.json())
app.use(cookieParser())

app.get("/",function(request,response){
    // console.log(__dirname)
    // console.log(path.join(__dirname,"index.html"))
    response.sendFile(path.join(__dirname,"landing.html"))
})

app.post("/signIn", function(request, response){
    var username = request.body.user
    var password = request.body.pass
    response.cookie("username", username)
    response.cookie("password", password)
    var usersFile = fs.readFileSync(usersDbPath,"utf-8")
    var usersObject = JSON.parse(usersFile)
    var found = false
    if(username in usersObject){       
        var passwordFromDB = usersObject[username]
        if (passwordFromDB == password){
            found = true
            response.send("Successfully logged in")
        }
    }
    if(found == false){
        response.send("Username or the password did not match")
    }
})

app.post("/signUp", function(request, response){
    var username = request.body.user
    var password = request.body.pass
    if (username == null || password == null || username == "" || password == ""){
        response.send("Username or password cannot be empty")
    }
    //store in a DB
    // 1. first we need to read the data to actually get the data
    // 2. And in the next step we can then edit the data and put it back in our file 

    // One of the steps that we need to do here is check if that same username is there in our database and if it is not there then we sign them up and if it is there then we give them a response which says the username already exists 

    var usersFile = fs.readFileSync(usersDbPath,"utf-8")
    var usersObject = JSON.parse(usersFile)
    if(username in usersObject){
        response.send("C2")
    }
    else{
        usersObject[username] = password
        fs.writeFileSync(usersDbPath, JSON.stringify(usersObject), "utf-8")
        response.send("C3")
    }
    
})



app.get("/expense", function(request, response, next){
        var username = request.cookies.username
        var password = request.cookies.password
        console.log(username)
        console.log(password)
        //we need to check if this username and password is already there in the Database.
        var usersFile = fs.readFileSync(usersDbPath,"utf-8")
        var usersObject = JSON.parse(usersFile)
        if(username in usersObject){
            var value = usersObject[username]
            if(value == password){
                next()
            }
            else{
                response.send("The password did not match")
            }
        }
        else{
            response.send("User does not exist")
        }
    },
    function(request,response){
    response.sendFile(path.join(__dirname,"index.html"))
}
)



app.listen(port_num,function(){
    console.log("Started Server")
})
