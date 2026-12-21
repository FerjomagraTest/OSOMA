const router = require('express').Router()
const loginController = require('./login.controllers')
const passport = require('passport')

router.get('/Osoma/es/Signin', loginController.loginRoute)

router.post('/Osoma/es/Signin', passport.authenticate('local-signin', {
    successRedirect: '/Osoma',
    failureRedirect: '/Osoma/es/Signin',
    failureFlash: true
}))

router.get('/Osoma', isLoggedIn, loginController.homePage)

function isLoggedIn(req,res,next){
    if (req.isAuthenticated()){
      return next()
    } 
    return res.redirect('/Osoma/es/Signin')
}

module.exports = router;