import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

const JWT_SECRET_KEY = process.env.JWT_SECRET_KEY || "mysecretkey";

const isAuth = (req: Request, res: Response, next: NextFunction) => {
    try {
        const authorization = req.headers.authorization;

        if (!authorization) {
            return res.status(401).json({
                ok: false,
                message: "Not authenticated"
            });
        }

        const [type, token] = authorization.split(" ");
        const jwtToken = type === "Bearer" ? token : authorization;

        if (!jwtToken) {
            return res.status(401).json({
                ok: false,
                message: "Token missing"
            });
        }

        const decoded = jwt.verify(jwtToken, JWT_SECRET_KEY) as { [key: string]: unknown };
        (req as any).user = decoded;
        next();
    } catch (error) {
        return res.status(401).json({
            ok: false,
            message: "Invalid or expired token",
            error: error instanceof Error ? error.message : error
        });
    }
};

export default isAuth;