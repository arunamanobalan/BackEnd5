const bcrypt = require("bcryptjs");
const User = require("../models/users.model"); // collection connection
const jwt = require("jsonwebtoken");

// method: POST
// Process: register to the web app
// route : public

const register = async (req, res) =>{
  try{

    const { username, email, password, role} = req.body;

     const userExists = await User.findOne({ email });

    if (userExists){
      return res.status(400).json({success: false,message: "User already exists"});

    }

    const hasedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
        username,
        email,
        password: hasedPassword,
        role
    });

    await user.save();

    res.status(201).json({success: true,message: "User registered successfully"});

    }catch(err){
        res.status(500).json({message: err.message})
    }
}


// method: POST
// Process: login to the web app
// route : public

const login = async (req, res) =>{
  try{

    const { email, password} = req.body;

    const user = await User.findOne({ email });
    
    if(!user){
      return res.status(400).json({success: false,message: "User Not Found!"});
    }
    
    const isMatch = await bcrypt.compare(password, user.password);

    if(!isMatch){
        return res.json({success: false,message:"Invalid Password"});
    }
     
    const token = jwt.sign(
        {
            id:user._id,
            role: user.role
        },
        process.env.JWT_SECRET,
        {
            expiresIn: "1h"
        }
    )
    

    res.status(201).json({success: true,message: "User loggedIn successfully",token,role:user.role,username:user.username});

    }catch(err){
        res.status(500).json({message: err.message})
    }
}

module.exports = {register, login};


