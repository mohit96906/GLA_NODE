const users = require('../modules/userModule');
exports.addUser = (req,res)=>{
      const user = req.body;
      console.log(user);
      res.json({
        message:"User added",
        user,
      })
      

}

exports.getUser = async (req, res) => {
  try {
    const { email } = req.query;

    const user = await user.findOne({ email });

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    res.status(200).json({
      message: "User found",
      user,
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};














