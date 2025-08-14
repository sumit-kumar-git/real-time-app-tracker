const { log } = require('console')
const express = require('express')
const http = require('http')
const path = require('path')
const { Server } = require('socket.io')

const app = express()
const port = 3000

const server = http.createServer(app)

const io = new Server (server)

app.set("view engine","ejs")
app.use(express.static(path.join(__dirname,"public")))

io.on("connection",function (socket){
    socket.on("send-location",(data) => {
        io.emit("recieved-location",{id:socket.id,...data})
    })
    console.log("Connected")
})

app.get("/", function (req,res) {
    res.render("index")
})

server.listen(port,"0.0.0.0",() => {
    
    console.log(`server is listimg at port ${port}`)

})
