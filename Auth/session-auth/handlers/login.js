export function LoginHandler(req,res) {
    if(req.session.userid){
      return res.redirect('/')
    }

    res.setHeader('Content-Type', 'text/HTML');
    res.write(`
    <h1>Login</h1>
    <form method="post" action="/process-login" accept-charset="UTF-8">
    <input type="text" name="username" placeholder="Username" /> <br>
    <input type="password" name="password" placeholder="Password" /> <br>
    <button type="submit">Login</button>
    </form>
    `);

    res.end();
}
