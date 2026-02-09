import jwt from 'jsonwebtoken'

const createToken = (payload,secret,duration) => {

    const token = jwt.sign(
        payload,
        secret,
        {expiresIn: duration}
    );

    return token;

}

export {createToken};