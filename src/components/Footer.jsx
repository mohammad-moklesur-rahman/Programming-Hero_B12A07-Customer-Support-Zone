import twitterIcon from "../assets/twitter.png";
import facebookIcon from "../assets/facebook.png";
import linkedinIcon from "../assets/linkedin.png";
import mailIcon from "../assets/mail.png";

const Footer = () => {
  return (
    <div className="bg-[#000000]">
      <div className="container mx-auto">
        <div className="py-20 grid px-4 md:px-0 md:grid-cols-3 lg:grid-cols-5 justify-between border-b">
          <div className="mb-8 lg:mb-0">
            <h2 className="text-2xl font-bold text-white mb-4">
              B12A07—Ticket System
            </h2>
            <p className="footerInfo">
              Website is taking too long to load. Unable to cancel recurring
              subscription. Customer did not receive confirmation email.
              Customer requested dark mode feature.
            </p>
          </div>
          <div className="grid md:justify-end mb-8 lg:mb-0">
            <div>
              <h1 className="footerTitle mb-4">Company</h1>
              <ul>
                <li className="footerInfo mb-4">
                  <a href="#">About Us</a>
                </li>
                <li className="footerInfo mb-4">
                  <a href="#">Our Mission</a>
                </li>
                <li className="footerInfo">
                  <a href="#">Contact Saled</a>
                </li>
              </ul>
            </div>
          </div>
          <div className="grid md:justify-end mb-8 lg:mb-0">
            <div>
              <h1 className="footerTitle mb-4">Services</h1>
              <ul>
                <li className="footerInfo mb-4">
                  <a href="#">Products & Services</a>
                </li>
                <li className="footerInfo mb-4">
                  <a href="#">Customer Stories</a>
                </li>
                <li className="footerInfo">
                  <a href="#">Download Apps</a>
                </li>
              </ul>
            </div>
          </div>
          <div className="grid lg:justify-end mb-8 lg:mb-0">
            <div>
              <h1 className="footerTitle mb-4">Information</h1>
              <ul>
                <li className="footerInfo mb-4">
                  <a href="#">Privacy Policy</a>
                </li>
                <li className="footerInfo mb-4">
                  <a href="#">Terms & Conditions</a>
                </li>
                <li className="footerInfo">
                  <a href="#">Join Us</a>
                </li>
              </ul>
            </div>
          </div>
          <div className="grid md:justify-end">
            <div>
              <h1 className="footerTitle mb-4">Social Links</h1>
              <ul>
                <li className="footerInfo mb-4">
                  <a href="#">
                    <img
                      className="inline mr-2"
                      src={twitterIcon}
                      alt="Twitter"
                    />{" "}
                    Twitter
                  </a>
                </li>
                <li className="footerInfo mb-4">
                  <a href="#">
                    <img
                      className="inline mr-2"
                      src={linkedinIcon}
                      alt="LinkedIn"
                    />{" "}
                    LinkedIn
                  </a>
                </li>
                <li className="footerInfo mb-4">
                  <a href="#">
                    <img
                      className="inline mr-2"
                      src={facebookIcon}
                      alt="Facebook"
                    />
                  </a>{" "}
                  Facebook
                </li>
                <li className="footerInfo">
                  <a href="#">
                    <img className="inline mr-2" src={mailIcon} alt="Gmail" />
                  </a>{" "}
                  Gmail
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div>
          <h2 className="text-white text-center py-8">
            © 2025 B12A07—Ticket System. All rights reserved.
          </h2>
        </div>
      </div>
    </div>
  );
};

export default Footer;
