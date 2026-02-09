import mongoose from "mongoose";

const startDB = async() => {
    try {

        await mongoose.connect(process.env.LIVE_DB_URL)
        // console.log('response : ',response)
        return {success:true,message:'Database connected successfully...'}
    } catch (error) {
        console.log('error while connecting to Database...',error);
        return {success:false,message:'error while connecting to Database...'}
    }
}

export default startDB