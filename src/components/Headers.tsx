import "../assets/css/components/Headers.css"
import { MdKeyboardArrowDown } from "react-icons/md";
import { SlBasket } from "react-icons/sl";

const Headers = () => {
  return (
    <div className="header_outer_conatiner">
        <div className="header_inner_conatiner">
            <div className="header_inner_conatiner_left"></div>
            <div className="header_inner_conatiner_mid">
                <div className="header_inner_conatiner_mid_first">Home</div>
                <div className="header_inner_conatiner_mid_second">About Us</div>
                <div className="header_inner_conatiner_mid_third">
                    <div className="header_inner_conatiner_mid_third_left">Designs</div>
                    <div className="header_inner_conatiner_mid_third_right"><MdKeyboardArrowDown className="header_inner_conatiner_mid_third_right_icon"/></div>

                    {/* 🔽 ✅ ADDED DROPDOWN MENU START */}
                    <div className="header_inner_conatiner_mid_third_dropdown">
                        <div className="dropdown_item">Modern</div>
                        <div className="dropdown_item">Classic</div>
                        <div className="dropdown_item">Custom</div>
                    </div>
                    {/* 🔽 ✅ ADDED DROPDOWN MENU END */}
                </div>
                <div className="header_inner_conatiner_mid_fourth">
                    <div className="header_inner_conatiner_mid_fourth_left">Offerings</div>
                    <div className="header_inner_conatiner_mid_fourth_right"><MdKeyboardArrowDown className="header_inner_conatiner_mid_fourth_right_icon"/></div>

                    {/* ✅ ADDED DROPDOWN FOR OFFERINGS */}
                    <div className="header_inner_conatiner_mid_fourth_dropdown">
                        <div className="dropdown_item">Modular Kitchen</div>
                        <div className="dropdown_item">Wardrobes</div>
                        <div className="dropdown_item">Living Room</div>
                    </div>
                </div>
                <div className="header_inner_conatiner_mid_five">
                    <div className="header_inner_conatiner_mid_five_left">Price Calculator</div>
                    <div className="header_inner_conatiner_mid_five_right"><MdKeyboardArrowDown className="header_inner_conatiner_mid_five_right_icon" /></div>

                    {/* ✅ ADDED DROPDOWN FOR PRICE CALCULATOR */}
                    <div className="header_inner_conatiner_mid_five_dropdown">
                        <div className="dropdown_item">Kitchen Estimate</div>
                        <div className="dropdown_item">Full Home Estimate</div>
                    </div>
                </div>
                <div className="header_inner_conatiner_mid_six">Contact Us</div>
            </div>
            <div className="header_inner_conatiner_right">
                <div className="header_inner_conatiner_right_left">
                    <div className="header_inner_conatiner_right_left_left">Login</div>
                    <div className="header_inner_conatiner_right_left_right"><SlBasket className="header_inner_conatiner_right_left_right_icon"/></div>
                </div>
                <div className="header_inner_conatiner_right_right">Get Free Estimate</div>
            </div>
        </div>
    </div>
  )
}

export default Headers