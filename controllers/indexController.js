const db = require("../db/queries");

async function getIndex(req, res, next) {
    try {
        const usernames = await db.getAllUsernames();
        console.log("Usernames: ", usernames);
        res.render("index", {
            title: "Home",
            usernames: usernames.map(u => u.username).join(", "),
        });
    }
    catch (error) {
        next(error);
    }
}

module.exports = {
    getIndex
}