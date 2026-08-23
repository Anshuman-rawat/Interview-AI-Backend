const mongoose = require("mongoose")

/**
 * job description schema
 * resume text
 * self description
 * 
 * jobMatch score:
 * 
 * Technical question:
 *          question,intention,answer
 * behavioral question:
 *          question,intention,answer
 * skill gaps:
 *          skill,severity(low(can be learn in 1-2 days),medium,high)
 * prepration plan:
 *          day,focus,tasks
 * 
 */
const technicalQusetionsSchemna = new mongoose.Schema({
    question:{
        type:String,
        required:[true,"Techincal question is required"]
    },
    intention:{
        type:String,
        required:[true,"Intention is required"]
    },
    answer:{
        type:String,
        require:[true,"Answer is required"]
    }

},{
    _id:false
}
)

const behavioralQuestionSchemna = new mongoose.Schema({
    question:{
        type:String,
        required:[true,"Techincal question is required"]
    },
    intention:{
        type:String,
        required:[true,"Intention is required"]
    },
    answer:{
        type:String,
        require:[true,"Answer is required"]
    }
},{
    _id:false
})

const skillGapsSchemna = new mongoose.Schema({
    skill:{
        type:String,
        required:[true,"skill is required"]
    },
    severity:{
        type:String,
        enum:["low","medium","high"],
        required:[true,"severity is required"]
    }
},{
    _id:false
})

const preprationPlanSchema = new mongoose.Schema({
    day:{
        type:Number,
        required:[true,"day is required"]

    },
    focus:{
        type:String,
        required:[true,"focus is required"]
    },
    tasks:[{
        type:String,
        required:[true,"tasks is required"]
    }]
})

const interviewReportSchema = new mongoose.Schema({
    jobDescription:{
        type:String,
        required:[true,"job descriptionis required"]
    },
    resume:{
        type:String,
    },
    matchScore:{
        type:Number,
        min:0,
        max:100
    },
    technicalQuestions:[technicalQusetionsSchemna],
    behavioralQuestions:[behavioralQuestionSchemna],
    skillGaps:[skillGapsSchemna],
    preparationPlan:[preprationPlanSchema],
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"user"
    },
    title:{
        type:String,
        default: "Untitled Interview Plan"
    }
},{
    timestamps:true
})


const interviewReportModel = mongoose.model("InterviewReport",interviewReportSchema);

module.exports = interviewReportModel;