import {compare,hash} from 'bcrypt'
import { createUser, getUserByEmail } from "../repositories/user.repository.js"

import AppError from '../utils/appError.js';

const userLoginService = async(email,userPassword) =>{

    const user = await getUserByEmail(email,true);

    if(!user){
        throw new AppError("user not found", 404);
    }

    const isPasswordCorrect = await compare(userPassword, user.password);

    if(!isPasswordCorrect){ 
        throw new AppError("Invalid password", 401);
    }

    return user;

}

const userSignupService = async(email,password) => {

    const user = await getUserByEmail(email);

    if(user){
        throw new AppError("User already exists", 409);
    }

    const hashedPassword = await hash(password, 10);

    const newUser = await createUser(email,hashedPassword)
        
    return newUser;
}


export {userLoginService,userSignupService}