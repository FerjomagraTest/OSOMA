const router = require('express').Router()
const signupControllers = require('./signUp.controllers')
const passport = require('passport')

router.get('/Osoma/es/Signup', signupControllers.signUpView)

router.post('/Osoma/es/Signup', passport.authenticate('local-signup', {
    successRedirect: '/Osoma/preview/register',
    failureRedirect: '/Osoma/es/Signup',
    failureFlash: true
  })
)

router.get('/Osoma/preview/register', isLoggedIn, signupControllers.firstPostView)

router.post('/Osoma/profile/UltData/:id', isLoggedIn, signupControllers.updateFirstInfo)

function isLoggedIn(req,res,next){
  if (req.isAuthenticated()){
    return next()
  } 
  return res.redirect('/Osoma/es/Signin')
}

module.exports = router;