import assets from "../assets/assets.js";


const Footer = ({theme}) => {
  return (
      <div className='bg-slate-50 dark:bg-gray-900 pt-10 sm:pt-10 mt-20 sm:mt-40 px-4 sm:px-10 lg:px-24 xl:px-40'>

{/*  Footer top */}
          <div className ='flex justify-between lg:items-center max-lg:flex-col gap-10'>
              <div className='flex justify-between lg:items-center max-lg:flex-col gap-10'>
                  <img src={theme === 'dark' ? assets.logo_dark :assets.logo} alt='logo' className='w-32 sm:w-44 '/>
                  <p className='max-w-md dark:text-white'>
                      From strategy to execution , we craft digital solutions to make your business forward
                  </p>
                  <ul>
                      <li><a href="#hero" className="hover:text-primary"> Home </a></li>
                      <li><a href="#service" className="hover:text-primary"> Services </a></li>
                      <li><a href="#our-work" className="hover:text-primary"> Our work </a></li>
                      <li><a href="#contact-us" className="hover:text-primary"> Contact us </a></li>
                  </ul>
              </div>
              <div></div>
          </div>
      </div>
  )
}
export default Footer;