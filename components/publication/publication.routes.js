const router = require('express').Router()
const publicationController = require('./publication.controllers')

router.get('/Osoma/recommendations/board', isLoggedIn, publicationController.publicationIndex)

router.get('/Osoma/dashboard/myBox/product/:id', isLoggedIn, publicationController.lookingForCustomers)

router.get('/Osoma/create/publication', isLoggedIn, publicationController.createPublicationView)

router.post('/Osoma/create/publication', isLoggedIn, publicationController.createPublicationPost)

router.post('/Osoma/create/publication/progress-prev', isLoggedIn, publicationController.recommendationLoader)

router.get('/Osoma/dashboard/myBox/service/:id', isLoggedIn, publicationController.dashboardServices)

router.get('/Platform/recommendation-search/:page', isLoggedIn, publicationController.searchingProductsRecommendations)

router.get('/Platform/service/recommendation-search/:page', isLoggedIn, publicationController.searchingServicesRecommendations)

router.post('/Platform/recommendation-email', isLoggedIn, publicationController.emailListPost)

function isLoggedIn(req,res,next){
    if (req.isAuthenticated()){
      return next()
    } 
    return res.redirect('/Osoma/es/Signin')
}

module.exports = router;