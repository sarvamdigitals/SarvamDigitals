
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  Instagram,
  Youtube,
  Mail,
  MapPin,
  Phone,
  MessageCircle,
  Sparkles,
  Globe,
  Heart,
} from "lucide-react";
import { contactDetails } from "../data/contact";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Our Services", path: "/services" },
    { name: "Portfolio", path: "/portfolio" },
    { name: "Contact", path: "/contact" },
  ];

  const services = [
    "Website Design & Development",
    "E-commerce Solutions",
    "Wedding Invitation Websites",
    "Booking Management Systems",
  ];

  const socialLinks = [
    {
      name: "Instagram",
      url: contactDetails.instagram,
      icon: Instagram,
    },
    {
      name: "YouTube",
      url: "https://youtube.com/@sarvamdigitals?si=xDaw8WMV9HQyu0hu",
      icon: Youtube,
    },
    {
      name: "WhatsApp",
      url: "https://wa.me/918120476080",
      icon: MessageCircle,
    },
  ];

  return (
    <footer className="relative overflow-hidden bg-[#F8F6FF] text-[#30234A]">

      {/* Background Effects */}
      <div className="absolute -top-32 -left-32 h-96 w-96 rounded-full bg-[#D8C5FF]/35 blur-[110px]" />
      <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-[#E9DFFF]/60 blur-[120px]" />

      <div className="relative z-10">

        {/* CTA Section */}
        <div className="container-width px-5 pt-16 pb-14 md:px-8">
          <div className="relative overflow-hidden rounded-3xl border border-[#E6DCFA] bg-gradient-to-br from-white via-[#F4EEFF] to-[#EDE4FF] p-8 shadow-[0_15px_50px_rgba(108,59,206,0.08)] md:p-12">

            <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#C4A8FF]/25 blur-3xl" />
            <div className="absolute -bottom-20 -left-10 h-56 w-56 rounded-full bg-[#DCCAFF]/40 blur-3xl" />

            <div className="relative z-10 flex flex-col items-center justify-between gap-8 text-center md:flex-row md:text-left">

              <div className="max-w-2xl">
                <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#DCCBFA] bg-white/80 px-4 py-2 text-sm font-medium text-[#7043B5]">
                  <Sparkles size={16} className="text-[#8B5CF6]" />
                  <span>Let's Build Something Amazing</span>
                </div>

                <h2 className="text-3xl font-bold leading-tight text-[#30234A] md:text-5xl">
                  Have a Project in Mind?
                  <span className="block text-[#8251D6]">
                    Let's Make It Happen.
                  </span>
                </h2>

                <p className="mt-4 max-w-xl text-sm leading-7 text-[#716582] md:text-base">
                  Turn your ideas into beautiful digital experiences.
                  Let's create something that makes your business stand out.
                </p>
              </div>

              <Link
                to="/get-quote"
                className="group inline-flex shrink-0 items-center gap-3 rounded-full bg-[#7545C5] px-7 py-4 font-semibold text-white shadow-lg shadow-[#7545C5]/20 transition duration-300 hover:-translate-y-1 hover:bg-[#5E32A8]"
              >
                Get a Free Quote
                <ArrowUpRight
                  size={20}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>

            </div>
          </div>
        </div>

        {/* Main Footer */}
        <div className="container-width px-5 pb-12 md:px-8">
          <div className="grid grid-cols-1 gap-12 border-b border-[#E5DCF3] pb-12 sm:grid-cols-2 lg:grid-cols-4">

            {/* Brand */}
            <div>
              <Link to="/" className="inline-block">
                <img
                  src="/Sarvam-logo.png"
                  alt="SARVAM Digitals"
                  className="mb-5 h-14 w-auto object-contain"
                />
              </Link>

              <p className="max-w-xs text-sm leading-7 text-[#716582]">
                We create modern, creative and user-friendly digital
                solutions that help businesses grow and build their
                online presence.
              </p>

              <div className="mt-6 flex items-center gap-3">
                {socialLinks.map((social) => {
                  const Icon = social.icon;

                  return (
                    <a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.name}
                      className="flex h-11 w-11 items-center justify-center rounded-full border border-[#E2D6F5] bg-white text-[#7545C5] shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#7545C5] hover:bg-[#7545C5] hover:text-white"
                    >
                      <Icon size={19} />
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="mb-6 text-lg font-bold text-[#382454]">
                Quick Links
              </h3>

              <ul className="space-y-4">
                {quickLinks.map((link) => (
                  <li key={link.name}>
                    <Link
                      to={link.path}
                      className="group inline-flex items-center gap-2 text-sm text-[#716582] transition hover:translate-x-1 hover:text-[#7545C5]"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-[#A78BFA] transition group-hover:scale-150" />
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div>
              <h3 className="mb-6 text-lg font-bold text-[#382454]">
                Our Services
              </h3>

              <ul className="space-y-4">
                {services.map((service) => (
                  <li
                    key={service}
                    className="flex items-start gap-3 text-sm text-[#716582] transition hover:text-[#7545C5]"
                  >
                    <Sparkles
                      size={15}
                      className="mt-0.5 shrink-0 text-[#9870E3]"
                    />
                    <span>{service}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h3 className="mb-6 text-lg font-bold text-[#382454]">
                Get in Touch
              </h3>

              <ul className="space-y-5">

                <li className="flex items-start gap-3">
                  <MapPin
                    size={19}
                    className="mt-0.5 shrink-0 text-[#8251D6]"
                  />
                  <span className="text-sm leading-6 text-[#716582]">
                    {contactDetails.location}
                  </span>
                </li>

                <li className="flex items-center gap-3">
                  <Phone
                    size={19}
                    className="shrink-0 text-[#8251D6]"
                  />
                  <a
                    href={`tel:${contactDetails.phone}`}
                    className="text-sm text-[#716582] transition hover:text-[#7545C5]"
                  >
                    {contactDetails.phone}
                  </a>
                </li>

                <li className="flex items-start gap-3">
                  <Mail
                    size={19}
                    className="mt-0.5 shrink-0 text-[#8251D6]"
                  />
                  <a
                    href={`mailto:${contactDetails.email}`}
                    className="break-all text-sm text-[#716582] transition hover:text-[#7545C5]"
                  >
                    {contactDetails.email}
                  </a>
                </li>

              </ul>

              <a
                href="https://wa.me/918120476080"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 inline-flex items-center gap-2 rounded-full border border-[#DCCBFA] bg-white px-5 py-3 text-sm font-semibold text-[#7545C5] shadow-sm transition duration-300 hover:border-[#7545C5] hover:bg-[#7545C5] hover:text-white"
              >
                <MessageCircle size={18} />
                Chat on WhatsApp
                <ArrowUpRight size={16} />
              </a>
            </div>

          </div>

          {/* Bottom Footer */}
          <div className="flex flex-col items-center justify-between gap-5 pt-7 text-center md:flex-row md:text-left">

            <p className="text-sm text-[#81758F]">
              © {currentYear} SARVAM Digitals. All Rights Reserved.
            </p>

            

            <p className="inline-flex items-center gap-1.5 text-sm text-[#81758F]">
              Made with
              <Heart size={15} className="fill-[#9870E3] text-[#9870E3]" />
              by SARVAM Digitals
            </p>

          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
