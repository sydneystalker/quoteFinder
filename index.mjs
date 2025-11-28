/*  
  Author: Sydney Stalker
  Class: CST 336 - Internet Programming
  Date: 11/28/2025
  Assignment: Lab 5 - Quote Finder
  File: index.mjs
  Abstract: 
     This file powers the Quote Finder app by connecting to the MySQL database 
     and providing all search features—by keyword, author, category, and likes. 
     It also supplies author details for the Bootstrap modal displayed on results pages.

    RUBRIC:
    Users are able to search quotes by keyword (15 pts)
    Users are able to search quotes by category; category list comes from database (15 pts)
    Users are able to search quotes by author's name; full name comes from database (15 pts)
    The quote's author is displayed along the quote (10 pts)
    When clicking on the author's name, all author's info is displayed in a Bootstrap modal, including the author's picture (20 pts)
    App has a nice design (10 pts)
    Users are able to search quotes by the range of likes (min - max) (15 pts)
*/

import express from 'express';
import mysql from 'mysql2/promise';

const app = express();

app.set('view engine', 'ejs');
app.use(express.static('public'));

//for Express to get values using POST method
app.use(express.urlencoded({extended:true}));

//setting up database connection pool
const pool = mysql.createPool({
    host: "w1h4cr5sb73o944p.cbetxkdyhwsb.us-east-1.rds.amazonaws.com",
    user: "f22soef3w721uqas",
    password: "w2rrbwa0a7q112xi",
    database: "qwfpbrplqjdhpu25",
    connectionLimit: 10,
    waitForConnections: true
});

//routes
// home page - load authors and categories for dropdowns
app.get('/', async (req, res) => {
    try {
        // authors for "Search by Author"
        const [authorRows] = await pool.query(`
            SELECT authorId, firstName, lastName
            FROM q_authors
            ORDER BY lastName, firstName
        `);

        // categories for "Search by Category"
        const [categoryRows] = await pool.query(`
            SELECT DISTINCT category
            FROM q_quotes
            ORDER BY category
        `);

        res.render('index', {
            authors: authorRows,
            categories: categoryRows
        });
    } catch (err) {
        console.error("Database error:", err);
        res.status(500).send("Database error");
    }
});



//searchByKeyword
app.get('/searchByKeyword', async (req, res) => {
    let keyword = req.query.keyword;
    let sql = `SELECT authorId, firstName, lastName, quote
               FROM q_quotes
               NATURAL JOIN q_authors
               WHERE quote LIKE ?`;
    let sqlParams = [`%${keyword}%`];
    const [rows] = await pool.query(sql, sqlParams);
    res.render("results", {"quotes": rows});
});

// searchByAuthor
app.get('/searchByAuthor', async (req, res) => {
    let authorId = req.query.authorId; 

    let sql = `SELECT authorId, firstName, lastName, quote
               FROM q_quotes
               NATURAL JOIN q_authors
               WHERE authorId = ?`;

    let sqlParams = [authorId];

    try {
        const [rows] = await pool.query(sql, sqlParams);
        res.render("results", { "quotes": rows });
    } catch (err) {
        console.error("Database error:", err);
        res.status(500).send("Database error");
    }
});

app.get('/api/author/:id', async (req, res) => {
  let authorId = req.params.id;
  let sql = `SELECT *
            FROM q_authors
            WHERE authorId = ?`;           
  let [rows] = await pool.query(sql, [authorId]);
  res.send(rows)
});

// searchByCategory
app.get('/searchByCategory', async (req, res) => {
    let category = req.query.category;

    let sql = `SELECT authorId, firstName, lastName, quote
               FROM q_quotes
               NATURAL JOIN q_authors
               WHERE category = ?`;
    let sqlParams = [category];

    try {
        const [rows] = await pool.query(sql, sqlParams);
        res.render("results", { quotes: rows });
    } catch (err) {
        console.error("Database error:", err);
        res.status(500).send("Database error");
    }
});

// searchByLikes
app.get('/searchByLikes', async (req, res) => {
    let minLikes = Number(req.query.minLikes);
    let maxLikes = Number(req.query.maxLikes);

    let sql = `SELECT authorId, firstName, lastName, quote
               FROM q_quotes
               NATURAL JOIN q_authors
               WHERE likes BETWEEN ? AND ?`;
    let sqlParams = [minLikes, maxLikes];

    try {
        const [rows] = await pool.query(sql, sqlParams);
        res.render("results", { quotes: rows });
    } catch (err) {
        console.error("Database error:", err);
        res.status(500).send("Database error");
    }
});





//dbTest
app.get("/dbTest", async(req, res) => {
   try {
        const [rows] = await pool.query("SELECT CURDATE()");
        res.send(rows);
    } catch (err) {
        console.error("Database error:", err);
        res.status(500).send("Database error");
    }
});

app.listen(3000, ()=>{
    console.log("Express server running")
})