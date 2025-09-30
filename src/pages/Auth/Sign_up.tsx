import "../../assets/css/pages/Auth/Sign_up.css"

const Sign = () => {
  return (
    <>
    <div className="sign_container">
        <div className="sign_left_container"></div>
        <div className="sign_right_container">
            <div className="sign_right_container_outer">
                <div className="sign_right_container_outer_inner_first">
                    <h3>Create Account</h3>
                </div>
                <div className="sign_right_container_outer_inner_second">
                    <div className="sign_right_container_outer_inner_second_first">
                        <div className="sign_right_container_outer_inner_second_first_top">
                            <h3>Full Name</h3>
                            <input className="sign_right_container_outer_inner_second_first_top_input" type="text" placeholder="Enter your full name"/>
                        </div>
                        <div className="sign_right_container_outer_inner_second_first_top">
                            <h3>Email</h3>
                            <input className="sign_right_container_outer_inner_second_first_top_input" type="text" placeholder="Enter your email"/>
                        </div>
                        <div className="sign_right_container_outer_inner_second_first_top">
                            <h3>Mobile Number</h3>
                            <input className="sign_right_container_outer_inner_second_first_top_input" type="tel" placeholder="Enter your mobile number"/>
                        </div>
                        <div className="sign_right_container_outer_inner_second_first_bottom">
                            <h3>Password</h3>
                            <input className="sign_right_container_outer_inner_second_first_bottom_input" type="password" placeholder="........"/>
                            {/* <span className="toggle_password_icon">👁️</span> */}
                        </div>
                        <div className="sign_right_container_outer_inner_second_first_bottom">
                            <h3>Confirm Password</h3>
                            <input className="sign_right_container_outer_inner_second_first_bottom_input" type="password" placeholder="........"/>
                            {/* <span className="toggle_password_icon">👁️</span> */}
                        </div>
                    </div>
                    <div className="sign_right_container_outer_inner_second_second">
                        <div className="sign_right_container_outer_inner_second_second_inner">
                            <h3>Sign Up</h3>
                        </div>
                    </div>
                </div>
                <div className="sign_right_container_outer_inner_fourth">Don't have any account?{" "}<a className="sign_right_container_outer_inner_fourth_inner" href="/auth/login">Sign In</a></div>
            </div>
        </div>
    </div>
    </>
  )
}

export default Sign