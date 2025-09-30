import "../../assets/css/pages/Auth/Login.css"

const Login = () => {
  return (
    <>
    <div className="login_container">
        <div className="login_left_container"></div>
        <div className="login_right_container">
            <div className="login_right_container_outer">
                <div className="login_right_container_outer_inner_first">
                    <h3>Log In</h3>
                </div>
                <div className="login_right_container_outer_inner_second">
                    <div className="login_right_container_outer_inner_second_first">
                        <h2>Welcome</h2>
                    </div>
                    <div className="login_right_container_outer_inner_second_second">
                        Please enter your details to proceed.
                    </div>
                </div>
                <div className="login_right_container_outer_inner_third">
                    <div className="login_right_container_outer_inner_third_first">
                        <div className="login_right_container_outer_inner_third_first_top">
                            <h3>Email</h3>
                            <input className="login_right_container_outer_inner_third_first_top_input" type="text" placeholder="Enter your email"/>
                        </div>
                        <div className="login_right_container_outer_inner_third_first_bottom">
                            <h3>Password</h3>
                            <input className="login_right_container_outer_inner_third_first_bottom_input" type="password" placeholder="........"/>
                            {/* <span className="toggle_password_icon">👁️</span> */}
                        </div>
                    </div>
                    <div className="login_right_container_outer_inner_third_second">
                        <div className="login_right_container_outer_inner_third_second_inner">
                            <h3>Log In</h3>
                        </div>
                    </div>
                </div>
                <div className="login_right_container_outer_inner_fourth">Don't have any account?{" "}<a className="login_right_container_outer_inner_fourth_inner" href="/auth/sign-up">Sign Up</a></div>
            </div>
        </div>
    </div>
    </>
  )
}

export default Login