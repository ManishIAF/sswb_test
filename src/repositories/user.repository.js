import User from "../models/user.model.js"

const getUserById = async(id) => {

    const user = await User.findById(id);
    return user;

}

const getUserByEmail = async (email, requirePassword = false) => {
    let query = User.findOne({ email });
    if (requirePassword) query = query.select("+password");
    return await query;
};  

const createUser = async ( email, password) => {

    const user = await User.create({
        email,
        password,
    });

    return user;   
}

export {getUserById,getUserByEmail,createUser}