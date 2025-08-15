import { FormEvent } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { GithubLogo, LinkedinLogo, EnvelopeSimple, PaperPlaneTilt } from "phosphor-react";
import { toast } from "@/hooks/use-toast";
import { motion } from "framer-motion";

const Contact = () => {
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    toast({ 
      title: "Message sent!",
      description: "Thanks for reaching out! I'll get back to you soon.",
      
    });
    (e.target as HTMLFormElement).reset();
  };

  const socialLinks = [
    {
      icon: <GithubLogo size={22} weight="fill" />,
      href: "https://github.com/vindhya-14",
      label: "Github",
      color: "hover:bg-gray-800"
    },
    {
      icon: <LinkedinLogo size={22} weight="fill" />,
      href: "https://www.linkedin.com/in/vindhya-r1/",
      label: "LinkedIn",
      color: "hover:bg-blue-600"
    },
    {
      icon: <EnvelopeSimple size={22} weight="fill" />,
      href: "mailto:vind22165.cs@rmkec.ac.in",
      label: "Email",
      color: "hover:bg-red-500"
    }
  ];

  return (
    <section id="contact" data-scroll-section className="relative py-20 md:py-32 bg-gradient-to-b from-background to-muted/10">
      <div className="mx-auto w-[min(1080px,92vw)]">
        <div className="mb-12 text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-3xl font-bold md:text-5xl mb-4 bg-clip-text text-transparent bg-gradient-to-r from-primary to-purple-600"
          >
            Let's Connect
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-muted-foreground max-w-2xl mx-auto text-lg"
          >
            Have a project in mind or want to collaborate? Drop me a message and I'll get back to you as soon as possible.
          </motion.p>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          <motion.form
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
            onSubmit={onSubmit} 
            className="glass-card glow-frame rounded-xl p-6 md:p-8 backdrop-blur-sm border border-muted/50 hover:border-primary/30 transition-colors"
          >
            <div className="grid gap-5">
              <Input 
                name="name" 
                placeholder="Your name" 
                required 
                className="bg-background/70 h-12 focus:ring-2 focus:ring-primary/50"
              />
              <Input 
                name="email" 
                type="email" 
                placeholder="Email address" 
                required 
                className="bg-background/70 h-12 focus:ring-2 focus:ring-primary/50"
              />
              <Textarea 
                name="message" 
                placeholder="Tell me about your project..." 
                required 
                className="min-h-[160px] bg-background/70 focus:ring-2 focus:ring-primary/50"
              />
              <Button 
                type="submit" 
                variant="hero" 
                className="w-fit mt-2 group"
              >
                Send Message
                <PaperPlaneTilt 
                  size={18} 
                  className="ml-2 group-hover:translate-x-1 transition-transform" 
                />
              </Button>
            </div>
          </motion.form>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            viewport={{ once: true }}
            className="glass-card glow-frame rounded-xl p-6 md:p-8 backdrop-blur-sm border border-muted/50 hover:border-primary/30 transition-colors flex flex-col justify-between"
          >
            <div>
              <h3 className="text-xl font-semibold mb-4">Other Ways to Reach Me</h3>
              <p className="text-muted-foreground mb-6">
                Prefer social media? I'm active on these platforms. Let's connect and build something amazing together!
              </p>
            </div>
            
            <div className="flex gap-4">
              {socialLinks.map((link, index) => (
                <motion.a
                  key={index}
                  whileHover={{ y: -5 }}
                  whileTap={{ scale: 0.95 }}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.label}
                  className={`${link.color} flex h-12 w-12 items-center justify-center rounded-full bg-muted/50 backdrop-blur-sm transition-all duration-300 text-foreground hover:text-white`}
                >
                  {link.icon}
                </motion.a>
              ))}
            </div>

            <div >
              
            </div>
            <div >
              
            </div>
            <div >
              
            </div>
            <div >
              
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;