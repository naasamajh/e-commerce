import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, Mail, MapPin, Phone } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-black text-white/60 pt-24 pb-12 border-t border-white/5 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute bottom-0 left-0 w-[800px] h-[800px] bg-demigod-500/5 blur-[150px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="text-3xl font-display font-bold text-white uppercase tracking-widest mb-6 block">
              F T <span className="text-demigod-500">Demigods</span>.
            </Link>
            <p className="text-xs leading-relaxed tracking-wider mb-8 text-justify">
              Wear Your Myth. Join the tribe of modern demigods. Bold, myth-inspired apparel for the fearless. Quality that speaks power.
            </p>
            <div className="flex space-x-6">
                {[
                  { Icon: Instagram, link: "https://www.instagram.com/ft.demigods?igsh=MWN5NWo2aHd3bGdhMA%3D%3D&utm_source=qr" },
                  { Icon: Facebook, link: "https://www.facebook.com/profile.php?id=61583472792361#" }, 
                  { Icon: Phone, link: "https://wa.me/919821107989" }
                ].map(({ Icon, link }, i) => (
                <a key={i} href={link} target="_blank" rel="noopener noreferrer" className="text-white hover:text-demigod-500 transition-colors transform hover:scale-110 duration-300">
                  <Icon size={20} strokeWidth={1.5} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white font-display uppercase tracking-widest mb-8 text-sm">Shop</h4>
            <ul className="space-y-4 text-xs tracking-widest uppercase">
              {[
                  { name: 'New Arrivals', link: '/shop' },
                  { name: 'Best Sellers', link: '/shop?sort=best_selling' },
                  { name: 'Collections', link: '/collections' },
                  { name: 'Accessories', link: '/shop?category=accessories' }
              ].map(item => (
                <li key={item.name}>
                  <Link to={item.link} className="hover:text-demigod-500 transition-colors hover:pl-2 duration-300 block">{item.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-display uppercase tracking-widest mb-8 text-sm">Support</h4>
            <ul className="space-y-4 text-xs tracking-widest uppercase">
              {[
                  { name: 'Contact Us', link: '/contact' },
                  { name: 'Shipping & Returns', link: '/contact' }, // Keeping simple for now
                  { name: 'Size Guide', link: '/size-guide' },
                  { name: 'FAQ', link: '/faq' }
              ].map(item => (
                <li key={item.name}>
                  <Link to={item.link} className="hover:text-demigod-500 transition-colors hover:pl-2 duration-300 block">{item.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-display uppercase tracking-widest mb-8 text-sm">Contact</h4>
            <ul className="space-y-6 text-xs tracking-widest">
              <li className="flex items-start group cursor-pointer hover:text-demigod-500 transition-colors">
                <MapPin size={16} className="mr-3 text-demigod-500 shrink-0 group-hover:animate-bounce" />
                <span>Block-H, Govindpuram, Ghaziabad</span>
              </li>
              <li className="flex items-center group cursor-pointer hover:text-demigod-500 transition-colors">
                <Phone size={16} className="mr-3 text-demigod-500 shrink-0 group-hover:rotate-12 transition-transform" />
                <a href="https://wa.me/919821107989" target="_blank" rel="noopener noreferrer">
                  +91 9821107989
                </a>
              </li>
              <li className="flex items-center group cursor-pointer hover:text-demigod-500 transition-colors">
                <Mail size={16} className="mr-3 text-demigod-500 shrink-0 group-hover:scale-110 transition-transform" />
                <a href="mailto:support@ftdemigods.com">support@ftdemigods.com</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-12 border-t border-white/5 text-[10px] uppercase tracking-widest">
          <p>© 2026 F T Demigods. All rights reserved.</p>
          <div className="flex space-x-8 mt-4 md:mt-0">
            <Link to="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="#" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
