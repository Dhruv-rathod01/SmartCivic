const userModel = require("../models/user");
const postModel = require("../models/post");


const createPost = async (req, res) => {
    try {
        let user = await userModel.findOne({
            email: req.user.email
        });

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        let { description, category, location, latitude, longitude } = req.body;
         if (!location?.trim() || !latitude?.trim() || !longitude?.trim()) {
            return res.status(400).json({
                success: false,
                message: "GPS location is required"
            });
        }
         latitude = Number(latitude);
        longitude = Number(longitude);

         if (
            !Number.isFinite(latitude) ||
            !Number.isFinite(longitude) ||
            latitude < -90 || latitude > 90 ||
            longitude < -180 || longitude > 180
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid GPS coordinates"
            });
        }

        let post = await postModel.create({
            user: user._id,
            description,
            category,
            location,
             coordinates: {
                type: "Point",
                coordinates: [longitude, latitude]
            },
            photo: req.file ? req.file.path : ""
        });

        user.posts.push(post._id);
        await user.save();

        return res.status(200).json({
            success: true,
            message: "Thank you for your response"
        });

    } catch (error) {
        console.log("Create post error:", error);

        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

const getMyReports = async(req,res)=>{
    try{
       
         let data = await postModel.find({user: req.user.userid}).sort({ date: -1 });

         return res.status(200).json({
            success: true,
            reports : data
         });
    } catch(error){
        return res.status(500).json({
      success: false,
      message: error.message
    });
    }
   
}
const likePost = async (req, res) => {

    let post = await postModel
        .findOne({ _id: req.params.id })
        .populate("user");

    if (post.likes.indexOf(req.user.userid) === -1) {

        post.likes.push(req.user.userid);

    } else {

        post.likes.splice(
            post.likes.indexOf(req.user.userid),
            1
        );

    }

    await post.save();

    res.redirect("/profile");
};
 
const home = async (req, res) => {
    try {
        const posts = await postModel
            .find()
            .populate("user", "name username")
            .sort({ date: -1 })
            .lean();

       
        posts.forEach((post) => {
            if (post.coordinates?.coordinates?.length === 2) {
                post.coordinates.coordinates =
                    post.coordinates.coordinates.map(
                        (value) => Number(value.toFixed(3))
                    );
            }
        });

        return res.status(200).json({
            success: true,
            posts,
            currentUserId: req.user.userid
        });

    } catch (error) {
        console.log("Home error:", error);

        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    createPost,
    likePost,
    getMyReports,
    home
};