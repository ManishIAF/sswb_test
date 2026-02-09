import mongoose,{Schema,model} from 'mongoose'

const sponsorshipApplicationSchema = Schema({
    eventname:{
        type:String,
        enum:[]
    },
    amount:{
        type:Number,
    },
    payment_mode:{
        type:String,
        enum:['online','offline'],
        default:'online'
    },
    company_name:{
        type:String,
    },
    address:{
        type:String,
    },
    city:{
        type:String,
    },
    state:{
        type:String,
    },
    country:{
        type:String,
    },
    pin_code:{
        type:String,
        trin:true
    },
    contact_name:{
        type:String,
    },
    contact_email:{
        type:String,
        trim:true,
        lowercase: true,
        match: [/^\S+@\S+\.\S+$/, "Please provide a valid email address"]
    },
    contact_phone:{
        type:Number,
        trim:true,
    },
    note:{
        type:String,
    }
})

sponsorshipApplicationSchema.index({
    payment_mode:1
})

const SponsorshipApplication = mongoose.models.SponsorshipApplication || model("sponsorship_application", sponsorshipApplicationSchema);

export default SponsorshipApplication;
