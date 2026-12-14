
import {
  Mail,
  MapPin,
  Camera,
  ArrowUp,
} from "lucide-react";

export default function Contact() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer id="contact" className="bg-[#351653] text-white">
      <div className="mx-auto max-w-7xl px-6 py-16 md:py-20">

        <div className="grid gap-12 md:grid-cols-2">

          <div>
            <h2 className="text-4xl font-extrabold md:text-5xl">
              Let's Make
              <span className="text-[#F4D323]"> Moves.</span>
            </h2>

            <p className="mt-6 max-w-md leading-8 text-white/70">
              Together, we can create a more inclusive skateboarding
              community where girls and women can thrive.
            </p>
          </div>

          <div className="space-y-6">

            <div className="flex items-center gap-4">
              <Mail className="text-[#F4D323]" />

              <div>
                <p className="text-sm text-white/50">Email</p>
                <a
                  href="mailto:info@sheskateskenya.org"
                  className="transition hover:text-[#F4D323]"
                >
                  Email us
                </a>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <MapPin className="text-[#F4D323]" />

              <div>
                <p className="text-sm text-white/50">Location</p>
                <p>Nairobi, Kenya</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <Camera className="text-[#F4D323]" />

              <div>
                <p className="text-sm text-white/50">Social Media</p>
                <a
                  href="https://www.instagram.com/sheskates.kenya"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition hover:text-[#F4D323]"
                >
                  Follow our journey
                </a>
              </div>
            </div>

          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-6 border-t border-white/15 pt-8 md:flex-row">

          <p className="text-sm text-white/60">
            © {new Date().getFullYear()} She Skates Kenya. All rights reserved.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="group flex items-center gap-2 text-[#F4D323] transition hover:text-white"
          >
            Back to top
            <ArrowUp
              size={18}
              className="transition-transform duration-300 group-hover:-translate-y-1"
            />
          </button>

        </div>
      </div>
    </footer>
  );
}
