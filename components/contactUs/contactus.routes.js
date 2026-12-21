const router = require('express').Router()
const contactUsControllers = require('./contactus.controllers')

router.get('/Osoma/contact', contactUsControllers.contactusView)

router.post('/Osoma/contact/us', contactUsControllers.contactusPost)

//userInterface

router.get('/Osoma/contact/us', isLoggedIn, contactUsControllers.contactUserInterface)

router.post('/Osoma/suggestions', isLoggedIn, contactUsControllers.contactUserInterfacePost)

function isLoggedIn(req,res,next){
    if (req.isAuthenticated()){
      return next()
    } 
    return res.redirect('/Osoma/es/Signin')
}

module.exports = router;