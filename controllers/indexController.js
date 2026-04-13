function getIndex(req, res, next) {
    try {
        console.log("usernames will be logged here - wip")
        res.render("index");
    }
    catch (error) {
        next(error);
    }
}

module.exports = {
    getIndex
}