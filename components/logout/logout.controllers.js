const controller = {}

controller.logout = (req,res) => {
    req.logout();
    res.redirect('/Osoma/es/Signin')
}

module.exports = controller;