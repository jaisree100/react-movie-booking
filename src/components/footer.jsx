<<<<<<< HEAD
import './footer.css';

function Footer(){
    return (
        <div className='footer'>
        <h4>cfvgbhnj</h4>
        </div>
    );
}

export default Footer;
=======
import './footer.css'; 
import fbImg from '../assets/fb-img.png';
import twImg from '../assets/twitter.png';
import utubeImg from '../assets/youtube.png';
import igImg from '../assets/instagram.png';
import appLogo from '../assets/APP-LOGO.png'

function Footer() {
  return (
    <footer className="footer">
      <img src={appLogo} alt='LOGO' className='foot-logo'/>
      <div className='footer-icons'>
        <img className='fb-logo' src={fbImg} alt='fb-img'/>
        <img className='twitter-logo' src={twImg} alt='twitter-img'/>
        <img className='youtube-logo' src={utubeImg} alt='Youtube-img'/>
        <img className='insta-logo' src={igImg} alt='Instagram-img'/>
      </div>
      <p>&copy; 2026 Movie App. All rights reserved.</p>
      <p>By accessing this page, you confirm that you have read, understood, and agreed to our Terms of Service, Cookie Policy, Privacy Policy, and Content Guidelines.</p>
    </footer>
  );
}

export default Footer; 
>>>>>>> 2f68336c546c0f69fcdaa3f78db477d2c19a6d3b
