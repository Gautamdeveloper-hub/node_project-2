
const { error } = require("console");
const fs = require("fs");
const requestHandler=((req, res) => {
  console.log(req.url, req.method, req.headers);
  if (req.url === "/") {
    res.setHeader("Content-Type", "text/html");
    res.write("<html>");
    res.write("<head> <title>Complete coding </title> </head>");
    res.write("<body><h1>Enter your detalis:</h1>");
    res.write('<form  action="/submit-detalis" method="POST">');
    res.write(
      '<input type="text" name:"username" placeholder="Enter your name "> <br>'
    );
    res.write('<label for="male"> Male:</label>');
    res.write('<input type="radio" id:"male" name:"gender" value:"male">');
    res.write('<label for="female">Female:</label>');
    res.write('<input type="radio" id:"female" name:"gender" value:"female" >');
    res.write(' <br><input type="submit" value:"Submit" >');
    res.write("</form>");
    res.write("</body>");
    res.write("</html>");
    return res.end();
  }
   else if (
  req.url.toLowerCase() === "/submit-detalis" &&
  req.method === "POST"){
    const body=[];
   res.on("data",chunk=>{
   body.push(chunk)
   });

   res.on("end",()=>{
    const fullBody = Buffer.concat(body).toString();
    console.log(fullBody);
    const params=new URLSearchParams(fullBody);
     const bodyObject =Object.fromEntries(params);
     console.log(bodyObject)
 fs.writeFile("user.txt", JSON.stringify(bodyObject),error=>{
  console.log("data written successfully")
   res.statusCode = 302;
  res.setHeader("Location", "/");
  return res.end();
 });
   });

}
else{
  res.statusCode=404;
  res.end(" 404  error page is not found ")
}
});


module.exports=requestHandler;
