const db = require("../db/queries");

async function getIndex(req, res, next) {
    try {
        const searchItem = req.query.search;
        let rows = null;
        if(searchItem){
            rows = await db.searchUsernames(searchItem);
        }
        else{
            rows = await db.getAllUsernames();
        }

        const usernames = (rows && rows.map(row => row.username).join(", "))|| "No results found";
        res.render("index", {
            title: "Home",
            query: rows,
            usernames: usernames,
        });
    }
    catch (error) {
        next(error);
    }
}

async function getDelete(req, res, next){
    try {
        await db.deleteAllUsernames();
        res.redirect("/");
    }
    catch (error) {
        next(error);
    }
}

module.exports = {
    getIndex,
    getDelete,
}