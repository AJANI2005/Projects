import express, { json, urlencoded } from "express";
import sessions from "express-session";
import { HomeHandler } from "./handlers/home.js";
import { LoginHandler } from "./handlers/login.js";
import { ProcessLoginHandler } from "./handlers/process-login.js";
import { LogoutHandler } from "./handlers/logout.js";
import cors from "cors"

const app=express();

app.use(cors())
app.use(
 sessions({
     secret: "some secret",
     cookie: {
        maxAge: 1000 * 60 * 60 * 24

     },
     resave: true,
     saveUninitialized: false
 })
)

app.use(json())
app.use(urlencoded({ extended: true }))


// Routes
app.get('/',HomeHandler); 
app.get('/login',LoginHandler);
app.get('/logout',LogoutHandler);
app.post('/process-login',ProcessLoginHandler);

app.listen(3000, ()=>{
  console.log("Server Running at port 3000")
})
