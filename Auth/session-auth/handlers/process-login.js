export function ProcessLoginHandler(req,res) {
  if (req.body.username !== 'admin' || req.body.password !== 'admin') {
    return res.send('Invalid username or password');
  }

  req.session.userid = req.body.username;
  console.log("Session ID: " , req.session.userid)
  res.redirect('/');
}

