import { useState } from 'react';
import { CONTACT_DATA, TELEGRAM_CONFIG } from '../constants/data';
import { SECTION_CLASSES, CONTAINER_CLASSES } from '../constants/designTokens';
import SectionHeading from './ui/SectionHeading';
import Button from './ui/Button';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const INPUT_CLASSES =
  'w-full bg-[#111] border border-[#222] rounded-lg px-4 py-3 text-white placeholder-[#666] focus:border-blue-500 focus:outline-none transition-colors mb-4';

export default function ContactSection() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const formRef = useScrollAnimation({ trigger: '.contact-field', stagger: 0.12 });

  const handleSubmit = (e) => {
    e.preventDefault();

    const payload = {
      method: 'sendMessage',
      url: `${TELEGRAM_CONFIG.apiUrl}/bot${TELEGRAM_CONFIG.botToken}/sendMessage`,
      body: {
        chat_id: TELEGRAM_CONFIG.chatId,
        text: `New contact from ${email}:\n${message}`,
      },
    };

    console.log(payload);
    setEmail('');
    setMessage('');
    setSent(true);
  };

  return (
    <section id="contact" className={`bg-[#0a0a0a] border-t border-[#222] ${SECTION_CLASSES}`}>
      <div className={CONTAINER_CLASSES}>
        <SectionHeading
          badge="Contact"
          title={CONTACT_DATA.title}
          subtitle={CONTACT_DATA.subtitle}
        />

        <form
          ref={formRef}
          onSubmit={handleSubmit}
          className="max-w-lg mx-auto mt-12"
        >
          <input
            type="email"
            required
            placeholder="Your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={`contact-field ${INPUT_CLASSES}`}
          />

          <textarea
            required
            placeholder="Your message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className={`contact-field ${INPUT_CLASSES} min-h-[120px] resize-none`}
          />

          <div className="contact-field w-full">
            <Button variant="primary" type="submit" className="w-full">
              Send Message
            </Button>
          </div>

          {sent && (
            <p className="text-center text-green-400 mt-4">Message sent!</p>
          )}
        </form>

        <div className="flex justify-center gap-6 mt-10">
          <a
            href={CONTACT_DATA.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-[#a1a1a1] hover:text-white transition-colors"
          >
            GitHub
          </a>
          <a
            href={CONTACT_DATA.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-[#a1a1a1] hover:text-white transition-colors"
          >
            LinkedIn
          </a>
          <a
            href={CONTACT_DATA.socials.twitter}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-[#a1a1a1] hover:text-white transition-colors"
          >
            Twitter
          </a>
        </div>
      </div>
    </section>
  );
}
