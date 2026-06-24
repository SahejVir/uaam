import jwt , { JwtPayload } from "jsonwebtoken" 

interface TokenPayload extends JwtPayload{
    userId : string
    email:string
    role:string
}

export function VERIFY(token : string): TokenPayload | null {
    try{
        const decoded = jwt.verify(token, process.env.JWT_SECRET as string) as TokenPayload;
        return decoded;
    }
    catch(error){
        return null;
    }
}