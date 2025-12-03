const express = require('express');

const port = 9000;

const app = express();

const path = require('path');

app.set('view engine','ejs');

app.use('/',express.static(path.join(__dirname,'public')));

const middleware = (req,res,next) => {
    if(req.query.register = "Yes"){
        return next();
    }
    return res.redirect('/');
}

app.get("/",(req,res) => {
    res.render("index");
})
app.get("/withOutMenu",middleware,(req,res) => {
    res.render("layouts-without-menu");
})
app.get("/withOutNavbar",middleware,(req,res) => {
    res.render("layouts-without-menu");
})
app.get("/layouts-fluid",middleware,(req,res) => {
    res.render("layouts-fluid");
})
app.get("/layouts-container",middleware,(req,res) => {
    res.render("layouts-container");
})
app.get("/auth-login-basic",middleware,(req,res) => {
    res.render("auth-login-basic");
})
app.get("/cards-basic",middleware,(req,res) => {
    res.render("cards-basic");
})
app.get("/extended-ui-perfect-scrollbar",middleware,(req,res) => {
    res.render("extended-ui-perfect-scrollbar");
})
app.get("/form-layouts-horizontal",middleware,(req,res) => {
    res.render("form-layouts-horizontal");
})
app.get("/forms-input-groups",middleware,(req,res) => {
    res.render("forms-input-groups");
})
app.get("/icons-boxicons",middleware,(req,res) => {
    res.render("icons-boxicons");
})
app.get("/pages-account-settings-account",middleware,(req,res) => {
    res.render("pages-account-settings-account");
})
app.get("/pages-misc-error",middleware,(req,res) => {
    res.render("pages-misc-error");
})
app.get("/tables-basic",middleware,(req,res) => {
    res.render("tables-basic");
})
app.get("/ui-carousel",middleware,(req,res) => {
    res.render("ui-carousel");
})
app.get("/form-layouts-vertical",middleware,(req,res) => {
    res.render("form-layouts-vertical");
})

app.listen(port, (err) => {
    if(err){
        console.log("Server Not Start on Port...");
    }
    console.log("Server Start on Port http://localhost:9000/");
})