const router = require('express').Router()
const productsControllers = require('./products.controllers')

router.get('/Osoma/index/products', productsControllers.productsIndexView)

router.get('/Osoma/products/add/Product', isLoggedIn, productsControllers.createProductViews)

router.post('/Osoma/products/addmultiple', isLoggedIn, productsControllers.createProductPost)

router.get('/Osoma/kindProduct', isLoggedIn, productsControllers.kindProduct)

router.get('/Osoma/products/view/:id', isLoggedIn, productsControllers.viewMyProductDetail)

router.get('/Osoma/products/edit/:id', isLoggedIn, productsControllers.productsEditView)

router.post('/Osoma/products/addmultiple/:id', isLoggedIn, productsControllers.editProductPost)

router.post('/Osoma/products/view/delete/:id/:nombre', isLoggedIn, productsControllers.deleteProduct)

router.get('/Osoma/products/user/view/:id', isLoggedIn, productsControllers.viewAnotherProduct)

function isLoggedIn(req,res,next){
    if (req.isAuthenticated()){
      return next()
    } 
    return res.redirect('/Osoma/es/Signin')
}

module.exports = router;