import "../assets/css/components/Footer.css"
import { FiFacebook } from "react-icons/fi";
import { FiTwitter } from "react-icons/fi";
import { FaInstagram } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa";

const Footer = () => {
  return (
    <div className="footer_outer_container">
        <div className="footer_inner_container">
          <div className="footer_inner_container_top">
            <div className="footer_inner_container_top_left">
              <div className="footer_inner_container_top_left_top">
                <div className="footer_inner_container_top_left_top_first"></div>
                <div className="footer_inner_container_top_left_top_second">
                  <span>V&S your premier destination for luxury and modern interior design.</span>
                </div>
              </div>
              <div className="footer_inner_container_top_left_bottom">
                <div className="footer_inner_container_top_left_bottom_inner">
                  <div className="footer_inner_container_top_left_bottom_inner_first"><FiFacebook className="footer_inner_container_top_left_bottom_inner_first_icon"/></div>
                  <div className="footer_inner_container_top_left_bottom_inner_second"><FiTwitter className="footer_inner_container_top_left_bottom_inner_second_icon"/></div>
                  <div className="footer_inner_container_top_left_bottom_inner_third"><FaInstagram className="footer_inner_container_top_left_bottom_inner_third_icon"/></div>
                  <div className="footer_inner_container_top_left_bottom_inner_fourth"><FaLinkedinIn className="footer_inner_container_top_left_bottom_inner_fourth_icon"/></div>
                </div>
              </div>
            </div>
            <div className="footer_inner_container_top_right">
              <div className="footer_inner_container_top_right_left">
                <div className="footer_inner_container_top_right_left_top"><span>Quick Access</span></div>
                <div className="footer_inner_container_top_right_left_bottom">
                  <div className="footer_inner_container_top_right_left_bottom_first"><span><a href="/">Home</a></span></div>
                  <div className="footer_inner_container_top_right_left_bottom_second"><span>About Us</span></div>
                  <div className="footer_inner_container_top_right_left_bottom_third"><span>Design Gallery</span></div>
                  <div className="footer_inner_container_top_right_left_bottom_fourth"><span>Site Services</span></div>
                  <div className="footer_inner_container_top_right_left_bottom_five"><span>Price Calculator</span></div>
                  <div className="footer_inner_container_top_right_left_bottom_six"><span>Blog</span></div>
                  <div className="footer_inner_container_top_right_left_bottom_seven"><span>FAQ</span></div>
                </div>
              </div>
              <div className="footer_inner_container_top_right_mid">
                <div className="footer_inner_container_top_right_mid_top">
                  <span>Our Services</span>
                </div>
                <div className="footer_inner_container_top_right_mid_bottom">
                  <div className="footer_inner_container_top_right_mid_bottom_first"><span>Modular Kitchen</span></div>
                  <div className="footer_inner_container_top_right_mid_bottom_second"><span>Full Home Interior</span></div>
                  <div className="footer_inner_container_top_right_mid_bottom_third"><span>Bedroom</span></div>
                  <div className="footer_inner_container_top_right_mid_bottom_fourth"><span>Living Room</span></div>
                  <div className="footer_inner_container_top_right_mid_bottom_five"><span>Dining Room</span></div>
                  <div className="footer_inner_container_top_right_mid_bottom_six"><span>Bathroom</span></div>
                  <div className="footer_inner_container_top_right_mid_bottom_seven"><span>Wardrobe</span></div>
                </div>
              </div>
              <div className="footer_inner_container_top_right_right">
                <div className="footer_inner_container_top_right_right_top"><span>Contact Us</span></div>
                <div className="footer_inner_container_top_right_right_bottom">
                  <div className="footer_inner_container_top_right_right_bottom_first"><span>info@vs.com</span></div>
                  <div className="footer_inner_container_top_right_right_bottom_second"><span>Greater Noida</span></div>
                </div>
              </div>
            </div>
          </div>
          <div className="footer_inner_container_bottom">
            <div className="footer_inner_container_bottom_left">
              <span>&copy;2013-2014 All Rights Reserved with VS.</span>
            </div>
            <div className="footer_inner_container_bottom_right">
              <span>Privacy Policy | Terms & Conditions</span>
            </div>
          </div>
        </div>
    </div>
  )
}

export default Footer