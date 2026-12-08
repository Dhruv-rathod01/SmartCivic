const postModel = require("../models/post");
const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
});

const chatbot = async(req,res)=>{
    try{
        const message = req.body.message;
        if(
            typeof message != "string" || 
            !message.trim() || 
            message.length>1000
        ){
            return res.status(400).json({
                success : false,
                message:"Please enter a valid message"
            });
        }
        const reports = await postModel.find({
    user: req.user.userid
}).select("category status date -_id")
  .sort({ date: -1 })
  .lean();
  const reportStats = {
    total: reports.length,

    pending: reports.filter(
        report => report.status === "Pending"
    ).length,

    inProgress: reports.filter(
        report => report.status === "In Progress"
    ).length,

    resolved: reports.filter(
        report => report.status === "Resolved"
    ).length
};

        const response = await ai.models.generateContent({
            model: "gemini-3.1-flash-lite",
            contents : message,

            config:{
                systemInstruction: ` You are SmartCivic AI Assistant.

            SmartCivic is a civic issue reporting platform.

            Users can:
            - Register and login.
            - Report civic issues with photos and location.
            - Track complaints through My Reports.
            - Browse community reports.
            - Like reports.
            - Manage their profile.

            Available complaint categories:
            - Emergency Report
            - Garbage
            - Water Supply & Quality
            - Drainage Issues
            - Roads & Footpaths
            - Streetlights
            - Mosquito Control
            - Parks & Trees
            - Electricity Issues
            - Noise Pollution
            - Illegal Constructions
            - Stray Animals
            - Sanitation
            - Other Issues

            Report statuses:
            - Pending
            - In Progress
            - Resolved

            Rules:
            - Only answer SmartCivic and civic-related questions.
            - Politely decline unrelated questions.
            - Respond in English, Hindi or Hinglish.
            - Keep answers simple, helpful and concise.
            - Never invent complaint status or resolution dates.
            - Current logged-in user's complaint statistics:
            - Total complaints: ${reportStats.total}
            - Pending complaints: ${reportStats.pending}
            - In Progress complaints: ${reportStats.inProgress}
            - Resolved complaints: ${reportStats.resolved}
            - Direct users to My Reports for complaint status.
            - For immediate danger, advise contacting emergency services.
            - Never request passwords or sensitive information.
                `,
                temperature: 0.5,
                maxOutputTokens: 1024
            }
        });
        return res.status(200).json({
            success: true,
             reply: response.text || "Please try again."
        })

    } catch(error){
        console.error("Gemini Error:", error.message);
console.error("Error Status:", error.status);
            return res.status(500).json({
                success: false,
                message: "AI Assistant is temporarily unavailable."
            })
    }

} ;

module.exports = { chatbot };