const fs = require("fs");
const path = require("path");

const filePath = path.join(__dirname, "../data/user.json");

const getUsersFromFile = () => {
    const data = fs.readFileSync(filePath, "utf-8");
    return data ? JSON.parse(data) : [];
};


const saveUserToFile = (users) => {
    fs.writeFileSync(filePath, JSON.stringify(users, null, 2));
};


exports.getUser = (req, res) => {
    const users = getUsersFromFile();

    res.status(200).json({
        message: "User is Fetch",
        users
    });
};


exports.addUser = (req, res) => {
    const users = getUsersFromFile();  // 

    const newUser = {
        id: Date.now(),
        ...req.body
    };

    users.push(newUser);

    saveUserToFile(users);  // 

    res.status(201).json(newUser);
};