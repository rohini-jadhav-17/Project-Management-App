

function Login({ subText, type }) {
    return (
        <div id="login" className="login-container">
            <h1 className="login-heading">{(type && type === "signUp") ? "Sign up" : "Login"}</h1>
            <p className="login-subtitle">Please {subText} to continue</p>
            {(type && type === "signUp") ? <input type="text" className="login-input" placeholder="Name" /> : ""}
            <input type="email" className="login-input" placeholder="Email id" />
            <input type="password" className="login-input" placeholder="Password" />
            <p className="login-subtitle text-green-color align-left">Forget password?</p>
            <button className="login-btn">{(type && type === "signUp") ? "Sign up" : "Login"}</button>
            <p className="login-subtitle">{(type && type === "signUp") ? "Already have an account?" : "Don't have an account?"} <a id="clickHere" className="text-green-color">click here</a></p>
        </div>
    )
};

export default Login;