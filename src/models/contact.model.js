import mongoose,{model,Schema} from 'mongoose';

const contactSchema = Schema({
    name:{
        type:String,
    },
    phone:{
        type:Number,
    },
    reason:{
        type:String,
    },
    message:{
        type:String,
    }
});


const Contact = mongoose.models.Contact || model('contact',contactSchema);

export default Contact;