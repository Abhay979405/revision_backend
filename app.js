const express=require('express')
const app=express()

app.get('/',(req,res)=>{
    res.send("hii phela route use kiya h")
})

app.get('/home',(req,res)=>{
    res.send("<h1>KESE HO ABHAY</h1>")
})

app.get('/profile',(req,res)=>{
    res.send("congrats profile route p aagyi")
})

app.get('/info',(req,res)=>{
    res.send({
        name:"abhay",
        age:20
    })
})
app.get('/check',(req,res)=>{
    console.log(req.method)
    res.send("hello")
})
app.listen(3000);