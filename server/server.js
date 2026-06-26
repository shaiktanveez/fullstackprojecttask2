const express = require("express");
const cors = require("cors");
const bcrypt = require("bcrypt");
const db = require("./db");

const app = express();

app.use(cors());
app.use(express.json());


const path = require("path");

app.use(express.static(path.join(__dirname, "../client")));

app.get("/", (req, res) => {
    res.send("Server Working");
});
app.post("/register", async (req, res) => {

    const { username, email, mobile, password } = req.body;

    try {

        // Check if user already exists
        const checkSql = "SELECT * FROM users WHERE  username = ? OR email = ? OR mobile = ?";

        db.query(checkSql, [ username,email, mobile], async (err, result) => {

            if (err) {
                return res.status(500).json({
                    message: "Server Error"
                });
            }
            if (result.length > 0) {
                return res.status(400).json({
                    message: "User already exists"
                });
            }

           
            const hashedPassword = await bcrypt.hash(password, 10);
            const insertSql =
                "INSERT INTO users(username,email,password,mobile) VALUES(?,?,?,?)";

            db.query(
                insertSql,
                [username, email, hashedPassword, mobile],
                (err, result) => {

                    if (err) {
                        return res.status(500).json({
                            message: "Registration Failed"
                        });
                    }

                    res.json({
                        message: "User Registered Successfully"
                    });

                }
            );

        });


    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: "Server Error"
        });

    }

});

app.post("/login", (req, res) => {

    const { email, password } = req.body;

    const sql = "SELECT * FROM users WHERE email = ?";

    db.query(sql, [email], async (err, result) => {

        if (err) {
            return res.status(500).json({
                message: "Server Error"
            });
        }

        if (result.length === 0) {
            return res.status(401).json({
                message: "Email doesn't exist. Please register first."
            });
        }

        const user = result[0];

        const isMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!isMatch) {
            return res.status(401).json({
                message: "Invalid Password"
            });
        }

        res.json({
            message: "Login Successful"
        });

    });

});

app.listen(5000, () => {
    console.log("Server Running On Port 5000");
});