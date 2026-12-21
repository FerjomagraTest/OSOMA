const router = require('express').Router()
const importExportController = require('./importExport.controllers')

router.post('/Osoma/restricted/search', importExportController.productListIndex)

router.get('/Osoma/product/:id', importExportController.productListId)

router.get('/Osoma/imports/addProduct', isLoggedIn, importExportController.productForm)

router.post('/Osoma/add/restricted', isLoggedIn, importExportController.productFormPost)

router.get('/Osoma/myrecords', isLoggedIn, importExportController.restrictedProductsList)

router.post('/Osoma/aeropost/search/users', isLoggedIn, importExportController.searchRestrictedProduct)

router.get('/Osoma/restricted/:id', isLoggedIn, importExportController.viewRestrictedProduct)

router.post('/Osoma/restricted/put/:id', isLoggedIn, importExportController.editRestrictedProductPut)

router.get('/Osoma/midocumento/:id', isLoggedIn, importExportController.viewDocument)

router.get('/Osoma/misregistros', isLoggedIn, importExportController.restrictedProducts)

function isLoggedIn(req,res,next){
    if (req.isAuthenticated()){
      return next()
    } 
    return res.redirect('/Osoma/es/Signin')
}

module.exports = router;