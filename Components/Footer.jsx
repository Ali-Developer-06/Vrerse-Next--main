import { 
  Mail, 
  MapPin, 
  ArrowRight,
  Linkedin,
  Twitter,
  Instagram,
  Facebook,
  Sparkles
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import Link from "next/link";
import Image from "next/image";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0F172A] text-white">
      {/* Main Footer */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-16">
          {/* Top Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
            {/* Left - Brand & Description */}
            <div className="max-w-xl">
              <div className="flex items-center gap-4 mb-6">
                {/* Logo */}
                <div className="w-14 h-14 rounded-xl flex items-center justify-center overflow-hidden">
                  <Image 
                    src="/favicon.png" 
                    alt="Versenext Logo" 
                    width={56} 
                    height={56}
                    className="w-full h-full object-contain"
                  />
                </div>
                <div>
                  <div className="text-3xl font-bold">Versenext</div>
                  <div className="text-gray-400 text-sm">Digital Excellence</div>
                </div>
              </div>
              
              <p className="text-gray-400 text-lg mb-8 leading-relaxed">
                Transforming businesses through innovative digital solutions 
                that drive growth and deliver measurable results.
              </p>
              
              {/* Newsletter */}
              <div className="max-w-md">
                <div className="flex items-center gap-2 text-gray-400 text-sm mb-4">
                  <Sparkles size={16} />
                  <span>Stay updated with our latest insights</span>
                </div>
                
                {/* Mobile responsive layout */}
                <div className="flex flex-col sm:flex-row gap-3">
                  {/* Email Input */}
                  <input
                    type="email"
                    placeholder="Your email address"
                    className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-[#3B82F6] transition-colors sm:flex-1"
                  />
                  
                  {/* Subscribe Button */}
                  <button className="w-full sm:w-auto px-6 py-3 bg-gradient-to-r from-[#3B82F6] to-[#F59E0B] text-white font-semibold rounded-lg hover:opacity-90 transition-opacity flex items-center justify-center gap-2">
                    Subscribe
                    <ArrowRight size={18} />
                  </button>
                </div>
              </div>
            </div>

            {/* Right - Contact Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Contact */}
              <div>
                <h3 className="text-xl font-bold mb-6">Get in Touch</h3>
                <div className="space-y-6">
                  <a 
                    href="mailto:contact@versenext.com" 
                    className="flex items-center gap-4 text-gray-400 hover:text-white transition-colors group"
                  >
                    <div className="w-12 h-12 rounded-lg bg-white/5 flex items-center justify-center group-hover:bg-[#3B82F6]/20 transition-colors">
                      <Mail size={20} className="text-[#3B82F6]" />
                    </div>
                    <div>
                      <div className="font-medium">Email Us</div>
                      <div className="text-sm">mail@versenext.com</div>
                      <div className="text-sm">versenextoffical@gmail.com</div>
                    </div>
                  </a>
                  
                  <a 
                    href="tel:+923001234567" 
                    className="flex items-center gap-4 text-gray-400 hover:text-white transition-colors group"
                  >
                    <div className="w-12 h-12 rounded-lg bg-white/5 flex items-center justify-center group-hover:bg-[#F59E0B]/20 transition-colors">
                      <FaWhatsapp size={20} className="text-[#00A63E]" />
                    </div>
                    <div>
                      <div className="font-medium">Whatsapp Us</div>
                      <div className="text-sm">+92 317 0142101</div>
                      <div className="text-sm">+92 321 1417347</div>
                    </div>
                  </a>
                </div>
              </div>

              {/* Location */}
              <div>
                <h3 className="text-xl font-bold mb-6">Our Location</h3>
                <div className="flex items-start gap-4 text-gray-400 hover:text-white transition-colors group">
                  <div className="w-12 h-12 rounded-lg bg-white/5 flex items-center justify-center group-hover:bg-white/10 transition-colors flex-shrink-0">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <div className="text-sm">Lahore, Pakistan</div>
                    <div className="text-xs mt-2">Global digital services</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="h-px bg-gradient-to-r from-transparent via-white/20 to-transparent mb-12" />

          {/* Bottom Section */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            {/* Copyright */}
            <div className="text-gray-500 text-sm">
              © {currentYear} Versenext. All rights reserved.
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-6">
              <div className="text-gray-400 text-sm">Follow us:</div>
              <div className="flex gap-4">
                {[
                  { icon: Linkedin, label: "LinkedIn", color: "#0077B5", href: "https://www.linkedin.com/company/verse-next" },
                  { icon: FaXTwitter, label: "Twitter", color: "#000000" },
                  { icon: Instagram, label: "Instagram", color: "#E4405F", href: "https://www.instagram.com/versenextoffical" },
                  { icon: Facebook, label: "Facebook", color: "#1877F2", href: "https://web.facebook.com/profile.php?id=61582336956912" },
                ].map((social, idx) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={idx}
                      target="_blank"
                      href={social.href}
                      className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center hover:scale-110 transition-all group"
                      aria-label={social.label}
                      style={{ '--social-color': social.color }}
                    >
                      <Icon 
                        size={20} 
                        className="text-gray-400 group-hover:text-[var(--social-color)] transition-colors" 
                      />
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="flex items-center gap-6">
              <div className="w-1 h-1 rounded-full bg-gray-600" />
              <Link 
                href="/portfolio" 
                className="text-sm text-gray-400 hover:text-white transition-colors"
              >
                View Projects
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Gradient Bottom Border */}
      <div className="h-1 bg-gradient-to-r from-[#3B82F6] via-[#F59E0B] to-[#3B82F6]" />
    </footer>
  );
};

export default Footer;