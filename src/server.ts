import { Express, Request, Response, NextFunction } from "express";
import express from "express";

const app: Express = express();

app.use(express.json());

const PORT = 3000;

const users = [
    {
        id: 1,
        fullname: "John Doe",
        email: "john.doe@example.com",
        password: "password123"
    },
     {
        id: 2,
        fullname: "Jane Smith",
        email: "jane.smith@example.com",
        password: "password456"
    }
]

app.get("/api/users", (req, res, next) => {
     return res.json({
        ok: true,
        users: users
     });
});

app.post("/api/login", (req: Request, res: Response, next: NextFunction) => {
    try {
        const { email, password } = req.body;
        const existingUser = users.find((user) => {
            return user.email === email ;
        });
        if(!existingUser) {
            return res.json({
                ok: false,
                message: "User not found"
            });
           
        }
         return res.status(200).json({
                ok: true,
                message: "Login successful",
            });
    } catch (error) {
        console.error(error);
    } 
})

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});