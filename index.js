// importing json-server package
const jsonserver=require('json-server')
//create a server instance
const serverApp=jsonserver.create()
//creating routes/api endpoint for resource in server
const router=jsonserver.router('db.json')
//creating json-server defalut middileware
const middilware=jsonserver.defaults()
// defining port number for server to run
const PORT=3000 || process.env.PORT
//configuring middileware and routes to server
serverApp.use(middilware)
serverApp.use(router)

serverApp.listen(PORT,(err)=>{
    console.log("server running At:",PORT)
    console.log(err)
})
