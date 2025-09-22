import { asyncHandler } from "../utils/asynchandler.js";

export const protect = asyncHandler((req, res, next) =>{



    if(req.headers.authorization && req.headers.authorization.startsWith('Bearer ')){
        const token = req.headers.authorization.split('')[1];

        if(!token){
            return res.status(401).json({message: 'No token, authorization denied'});
        }   

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user= decoded.user;

    next();
}
}
)