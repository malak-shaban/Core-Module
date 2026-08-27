const http = require("http");
const fs = require("fs");

const server = http.createServer((req, res) => {
    const users = JSON.parse(fs.readFileSync("./users.json", "utf8"));
    res.setHeader("Content-Type", "application/json");

    // 1
    if (req.method === "POST" && req.url === "/user") {
        let body = "";
        req.on("data", (chunk) => {
            body += chunk;
        });
        req.on("end", () => {
            const data = JSON.parse(body);
            const exist = users.find((user) => user.email === data.email);
            if (exist) {
                res.statusCode = 400;
                res.end(JSON.stringify({
                    message: "Email already exists."
                }));
                return;
            }
            const newUser = {
                id: users.length + 1,
                name: data.name,
                age: data.age,
                email: data.email
            };
            users.push(newUser);
            fs.writeFileSync(
                "./users.json",
                JSON.stringify(users, null, 2)
            );
            res.statusCode = 201;
            res.end(JSON.stringify({
                message: "User added successfully."
            }));
        });
        return;
    }

    // 2
    if (req.method === "PATCH" && req.url.startsWith("/user/")) {
        const id = Number(req.url.split("/")[2]);
        const user = users.find((user) => user.id === id);
        if (!user) {
            res.statusCode = 404;
            res.end(JSON.stringify({
                message: "User not found."
            }));
            return;
        }
        let body = "";
        req.on("data", (chunk) => {
            body += chunk;
        });
        req.on("end", () => {
            const data = JSON.parse(body);
            if (data.name !== undefined) {
                user.name = data.name;
            }
            if (data.age !== undefined) {
                user.age = data.age;
            }
            if (data.email !== undefined) {
                user.email = data.email;
            }
            fs.writeFileSync(
                "./users.json",
                JSON.stringify(users, null, 2)
            );
            res.end(JSON.stringify({
                message: "User age updated successfully."
            }));
        });
        return;
    }
    // 3
    if (req.method === "DELETE" && req.url.startsWith("/user/")) {
        const id = Number(req.url.split("/")[2]);
        const index = users.findIndex((user) => user.id === id);
        if (index === -1) {
            res.statusCode = 404;
            res.end(JSON.stringify({
                message: "User not found."
            }));
            return;
        }
        users.splice(index, 1);
        fs.writeFileSync(
            "./users.json",
            JSON.stringify(users, null, 2)
        );
        res.end(JSON.stringify({
            message: "User deleted successfully."
        }));
        return;
    }

    // 4
    if (req.method === "GET" && req.url === "/user") {
        res.end(JSON.stringify(users));
        return;
    }

    // 5
    if (req.method === "GET" && req.url.startsWith("/user/")) {
        const id = Number(req.url.split("/")[2]);
        const user = users.find((user) => user.id === id);
        if (!user) {
            res.statusCode = 404;
            res.end(JSON.stringify({
                message: "User not found."
            }));
            return;
        }
        res.end(JSON.stringify([user]));
        return;
    }
    res.statusCode = 404;
    res.end(JSON.stringify({
        message: "Route not found."
    }));
});
server.listen(3000, () => {
    console.log("Server running on port 3000");
});