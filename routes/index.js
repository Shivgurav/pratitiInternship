var express = require('express');
var router = express.Router();
const{addUser,findUser}=require('../dao/loginDao.js');

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Express' });
});
router.get('/login', (req, res) => {
  res.render('login');  
});

router.post('/login',async (req, res) => {
  const { username,password } = req.body;

  
 
     const result = await findUser(username);

            if (result.length === 0) {
                 res.json({ success: false, message: "Invalid credentials" });
        } else if (result[0].password !== password) {
                  res.json({ success: false, message: "Invalid credentials" });
            } else {
                res.json({ success: true });
            }

 
});
router.get('/signup', (req, res) => {
    res.render('signup');
});
router.post('/signup', async (req, res) => {
    const { username, email, password } = req.body;
 const user = {
        username: username,
        password: password,
        email: email
    };
    try {
        await addUser(user);
        res.json({ success: true });
    } catch (err) {
    console.error("Signup error:", err);  
    res.status(500).json({
        success: false,
        message: err.message
    });
}

});


module.exports = router;
