import jwt from "jsonwebtoken";
import { createUser, getByEmail, comparePass } from "../pkg/user/userScheme.js";

export const signup = async (req, res) => {
    try {
        const { name, email, password, role } = req.body;

        const newUser = await createUser({
            name,
            email,
            password,
            role
        });

        return res.status(200).json({ status: "ok", data: { user: newUser } });
    }
    catch (err) {
        return res.status(500).json({ status: "bad", error: err.message });
    }
}

export const login = async (req, res) => {
    try
    {
        const {email, password} = req.body;

        if(!email || !password)
            return res.status(400).json({status: "bad", error: "Please provide an email and password"});

        const user = await getByEmail(email);

        if(!user)
            return res.status(400).json({status: "bad", error: "That user doesn't exist"});

        console.log(`User banned status: ${user.isBanned}`);
        if(user.isBanned == true)
        {
            return res.status(401).json({status: "blocked", error:"You are banned from this website."});
        }

        const isPassMatch = await comparePass(user, password);

        if(!isPassMatch)
            return res.status(400).json({status:"bad", error: "Password is invalid"});

        const token = jwt.sign(
            {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
            },
            process.env.JWT_SECRET,
            {
                expiresIn: process.env.JWT_EXPIRE
            }
        );

        return res.status(200).json({status: "ok", token});
    }
    catch(err)
    {
        res.status(500).json({status: "bad", error: err.message});
    }
}