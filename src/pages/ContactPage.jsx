import { FaGithub, FaWhatsapp } from "react-icons/fa";

function ContactPage() {
  return (
    <section id="contact" className="mx-auto w-full max-w-7xl px-3 md:px-5">
      <div className="rounded-[2rem] border border-white/10 bg-[linear-gradient(180deg,#17171a_0%,#0f0f11_100%)] p-6 shadow-[0_24px_70px_rgba(0,0,0,0.3)] md:p-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="rounded-[1.8rem] border border-white/10 bg-zinc-900 p-6 shadow-[0_10px_30px_rgba(0,0,0,0.18)] md:p-8">
            <span className="mb-3 inline-flex rounded-full border border-white/10 bg-zinc-800 px-4 py-1 text-xs font-bold uppercase tracking-[0.28em] text-zinc-300">
              Contact
            </span>
            <h1 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-none text-white">
              Ready to build something cleaner?
            </h1>
            <p className="mt-6 text-lg leading-8 text-zinc-400">
              Share the idea. I will shape the look.
            </p>

            <div className="mt-8 space-y-4">
              <div className="rounded-[1.5rem] border border-white/10 bg-zinc-950 p-5">
                <p className="text-xs uppercase tracking-[0.28em] text-zinc-500">
                  Email
                </p>
                <p className="mt-2 text-sm sm:text-base break-all text-white">
                  salahsharafdin@gmail.com
                </p>
              </div>
               <div className="rounded-[1.5rem] border border-white/10 bg-zinc-950 p-5">
                <p className="text-xs uppercase tracking-[0.28em] text-zinc-500">
                  My Github 
                </p>
                <a href="https://github.com/salahsharafdin" target="_blank" rel="noopener noreferrer" className="mt-6 text-sm sm:text-base break-all text-white inline-flex justify-center items-center">
                  <FaGithub className="inline-block w-5 h-5 mr-1" />
                </a>
              </div>
            </div>
          </div>
             <div className="rounded-[2rem] border border-white/10 bg-[linear-gradient(180deg,#17171a_0%,#0f0f11_100%)] p-6 shadow-[0_24px_70px_rgba(0,0,0,0.3)] md:p-8">
        <div className="grid grid-cols-1 gap-6">
          
          <div className="rounded-[1.8rem] border border-white/10 bg-zinc-900 p-6 shadow-[0_10px_30px_rgba(0,0,0,0.18)] md:p-8 text-center">
            
            <span className="mb-3 inline-flex rounded-full border border-white/10 bg-zinc-800 px-4 py-1 text-xs font-bold uppercase tracking-[0.28em] text-zinc-300">
              Contact
            </span>

            <h1 className="font-display text-3xl sm:text-4xl md:text-5xl leading-none text-white">
              Let's chat on WhatsApp
            </h1>

            <p className="mt-4 text-lg text-zinc-400">
              Fastest way to reach me 🚀
            </p>

            <div className="mt-8">
              <a
                href="https://wa.me/+252617621631"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full bg-green-500 px-6 py-3 text-sm font-bold text-white hover:bg-green-400 transition"
              >
                <FaWhatsapp className="w-5 h-5 mr-2" />
                Chat on WhatsApp
              </a>
            </div>

          </div>

        </div>
      </div>
         
        </div>
      </div>
    </section>
  );
}

export default ContactPage;
