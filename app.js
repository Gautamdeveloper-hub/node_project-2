const http=require("http")
const requestHandler = require("./server");

const server = http.createServer(requestHandler)

const port =3000;
server.listen(port,()=>{
  console.log(`Runnig server on address http://localhost:${port}`)
})