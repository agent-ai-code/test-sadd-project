import { CONTACT_DATA } from '../constants/data';

const Footer = () => {
  const { socials } = CONTACT_DATA;

  return (
    <footer className="border-t border-[#222] py-8 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm text-[#666]">
          &copy; 2026 Alex Mercer. Built with React &amp; GSAP.
        </p>
        <div className="flex gap-6">
          {Object.entries(socials).map(([name, url]) => (
            <a
              key={name}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-[#666] hover:text-white transition-colors"
            >
              {name.charAt(0).toUpperCase() + name.slice(1)}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
