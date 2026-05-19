const Url = require("../models/url") ;
const shortid = require("shortid");

const shortenUrl = async(req,res)=>{
  try{
    const {originalUrl} = req.body;
    const shortCode = shortid.generate();
    const newUrl = new Url({
      originalUrl,
      shortCode
    });
    await newUrl.save();
    res.json({
      shortUrl:
      `http://localhost:3000/${shortCode}`
    });
  }catch(error){
    res.status(500).json({
      message:"Server Error"
    });
  }
};
const redirectUrl = async(req,res)=>{
  try{
    const {shortCode} = req.params;
    const url = await Url.findOne({shortCode});
    if(url){
      return res.redirect(url.originalUrl);
    }
    res.status(404).json({
      message:"URL not found"
    });
  }catch(error){
    res.status(500).json({
      message:"Server Error"
    });
  }
};
module.exports = {
  shortenUrl,
  redirectUrl
};