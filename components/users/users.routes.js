const router = require('express').Router()
const usersControllers = require('./users.controllers')

const multer = require('multer')

var storage = multer.diskStorage({
  destination: './uploads',
  filename: function(req,file,callback){
    callback(null, Date.now() + file.originalname)
  }
})

var imageFilter = function(req,file,cb){
  if(!file.originalname.match(/\.(jpg|jpeg|png|gif)$/i)){
    return cb(new Error('Only image files are allowed!'), false)
  }
  cb(null, true)
}

var upload = multer({
  storage: storage,
  imageFilter : imageFilter,
  limits: { fieldSize: 25 * 1024 * 1024 }
})

router.get('/Osoma/profile/user', isLoggedIn, usersControllers.userProfileView)

router.get('/Osoma/:id', isLoggedIn, usersControllers.otherUserProfile)

router.post('/Osoma/profile/user/:id/:comp_name', isLoggedIn, upload.single('imagePortada'), usersControllers.changePortrait)

router.post('/Osoma/picture/:id', isLoggedIn, upload.single('imgperfil'), usersControllers.changeLogo)

router.post('/Osoma/picture/market/:id', isLoggedIn, upload.single('imageMarket'), usersControllers.changeMarketLocalPicture)

router.get('/Osoma/profile/user/edit', isLoggedIn, usersControllers.editProfileView)

router.post('/Osoma/profile/user/:id', isLoggedIn, upload.single('imgperfil'), usersControllers.editProfilePut)

router.get('/Osoma/profile/resetPassword/:id', isLoggedIn, usersControllers.passwordResetView)

router.post('/Osoma/profile/resetPassword/:id', isLoggedIn, usersControllers.passwordResetPut)

router.get('/Osoma/username/updating', isLoggedIn, usersControllers.updateEmailView)

router.post('/Osoma/profile/username/:id/:username', isLoggedIn, usersControllers.updateEmailPut)

router.get('/Osoma/profile/procedure/DELETE/:id/:comp_name/:username', isLoggedIn, usersControllers.deleteAccountProcedure)

router.post('/Osoma/profile/DELETE/:id/:comp_name/:username/:fecha_signup', isLoggedIn, usersControllers.deleteAccountDeleteMethod)

router.get('/Osoma/endAccount', usersControllers.endAccount)

router.get('/Osoma/see/you/later/dintair', usersControllers.byeByeDintair)

function isLoggedIn(req,res,next){
    if (req.isAuthenticated()){
      return next()
    } 
    return res.redirect('/Osoma/es/Signin')
}

module.exports = router;