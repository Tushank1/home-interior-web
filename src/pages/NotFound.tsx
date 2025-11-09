import Footer from "../components/Footer";
import Headers from "../components/Headers";
import "../assets/css/components/NotFound.css"

const NotFound = () => {
  return (
    <>
    <Headers />
    <div className="outer_container">
      <div className="outer_container_inner">
        <div className="outer_container_inner_top"><span>404</span></div>
        <div className="outer_container_inner_mid">
          <span>Oops! Page Not Found</span>
        </div>
        <div className="outer_container_inner_bottom">
          <span>The page you're looking for cannot be found. Take a break before trying again.</span>
        </div>
        <a href="/">Go back home</a>
      </div>
    </div>
    <Footer />
    </>
  );
};

export default NotFound;
