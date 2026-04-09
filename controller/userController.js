const Users = require('../models/Users');

const addUser = async (req,res)=>{
    try{
        const {name,email,phone} = req.body;
        const user =await Users.create({name,email,phone});
        if(!user){
            res.status(500).send("Failed to add User");
        }
        res.status(200).json(user);
    }
    catch(err){
        console.log(err);
    }
}

const deleteUser = async(req,res)=>{
    try{
        const {id} = req.params;
        const user =await Users.destroy({
            where:{
                id:id
            }
        });
        if(!user){
            res.status(404).send("User not found");
        }
        res.status(200).json({message:"User deleted Successfully"});
    }
    catch(err){
        console.log(err);
    }

}
const editUser = async(req,res)=>{
    try{
        const {name,email,phone} = req.body;
        const {id} = req.params;
        const user =await Users.findByPk(id);
        if(!user){
            res.status(404).send("User not found");
            return;
        }
        user.name = name;
        user.email = email;
        user.phone = phone;
        await user.save();
        res.status(200).json({message:"User edited Successfully"});
    }
    catch(err){
        console.log(err);
    }
}

const getAllUsers = async(req,res)=>{
    try{
        const user =await Users.findAll();
        if(!user){
            res.status(500).send("Failed to Fetch Users User");
            return;
        }
        res.status(200).json(user);
    }
    catch(err){
        console.log(err);
    }

}

module.exports = {addUser,deleteUser,editUser,getAllUsers}