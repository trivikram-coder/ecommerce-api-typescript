import { JwtPayload } from "jsonwebtoken";
interface UserPayload extends JwtPayload{
    id:string,
    email:string
}
declare global {
  namespace Express {
    interface Request {
      user?: UserPayload;
    }
  }
}