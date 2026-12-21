const router = require('express').Router()
const indexControllers = require('./services.controllers')

router.get('/Osoma/users/view', isLoggedIn, indexControllers.osomaUsersView)

router.get('/Osoma/services/osomauser', isLoggedIn, indexControllers.createOsomaUserView)

router.post('/Osoma/services/create/osomauser', isLoggedIn, indexControllers.createOsomaUserPost)

router.get('/Osoma/services/view/:id', isLoggedIn, indexControllers.osomaUserDetail)

router.get('/Osoma/services/view/uploadfile/:id', isLoggedIn, indexControllers.osomaUploadFilesView)

router.get('/Osoma/services/add/Service', isLoggedIn, indexControllers.createServiceViews)

router.post('/Osoma/services/addmultiple', isLoggedIn, indexControllers.createServicePost)

router.get('/Osoma/services/view/:id', isLoggedIn, indexControllers.serviceViewDetail)

router.get('/Osoma/services/edit/:id', isLoggedIn, indexControllers.editServiceView)

router.post('/Osoma/services/addmultiple/:id', isLoggedIn, indexControllers.editServicePut)

router.post('/Osoma/services/view/delete/:id/:nombre', isLoggedIn, indexControllers.deleteServicePut)


function isLoggedIn(req,res,next){
    if (req.isAuthenticated()){
      return next()
    } 
    return res.redirect('/Osoma/es/Signin')
}

module.exports = router;