import { motion, AnimatePresence } from 'motion/react';
import { X, Clock, Calendar, User, Share2, Copy, BookOpen } from 'lucide-react';
import { BlogPost } from '../types';

interface BlogReaderModalProps {
  blog: BlogPost | null;
  onClose: () => void;
}

export default function BlogReaderModal({ blog, onClose }: BlogReaderModalProps) {
  if (!blog) return null;

  const handleShareCopy = () => {
    navigator.clipboard.writeText(window.location.href);
    alert('Bespoke publication link copied to clipboard. Secure share active.');
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto" id={`blog-reader-overlay-${blog.id}`}>
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-charcoal-dark/75 backdrop-blur-md"
        />

        {/* Modal Outer */}
        <div className="flex min-h-screen items-center justify-center p-4 sm:p-6 md:p-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 30 }}
            className="relative z-10 w-full max-w-3xl overflow-hidden rounded-3xl bg-white shadow-2xl border border-gray-100"
          >
            {/* Top Close Bar */}
            <button
              id="close-blog-modal-btn"
              onClick={onClose}
              className="absolute top-6 right-6 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white text-luxury-navy shadow-md hover:bg-gold-accent hover:text-white transition-all cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Publication Hero Banner */}
            <div className="relative aspect-16/9 bg-charcoal-dark overflow-hidden">
              <img
                src={blog.image}
                alt={blog.title}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover brightness-95"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              
              {/* Publication details overlay */}
              <div className="absolute bottom-6 left-8 right-8 text-white">
                <span className="rounded-full bg-gold-accent/90 px-3.5 py-1.5 font-sans text-[0.6rem] font-bold tracking-widest uppercase text-luxury-navy">
                  {blog.category}
                </span>
                <h3 className="mt-3.5 font-serif text-xl sm:text-2xl md:text-3xl font-semibold tracking-tight leading-tight">
                  {blog.title}
                </h3>
              </div>
            </div>

            {/* Publication Body */}
            <div className="p-8 sm:p-10">
              
              {/* Meta information row */}
              <div className="flex flex-wrap items-center justify-between border-b border-gray-100 pb-5 mb-8 text-gray-400 text-xs font-semibold gap-4">
                <div className="flex items-center space-x-5">
                  <div className="flex items-center space-x-1.5">
                    <User className="h-4 w-4 text-gold-accent" />
                    <span>{blog.author}</span>
                  </div>
                  <div className="flex items-center space-x-1.5">
                    <Calendar className="h-4 w-4 text-gold-accent" />
                    <span>{blog.date}</span>
                  </div>
                  <div className="flex items-center space-x-1.5">
                    <Clock className="h-4 w-4 text-gold-accent" />
                    <span>{blog.readTime}</span>
                  </div>
                </div>

                <button
                  id="copy-blog-link-btn"
                  onClick={handleShareCopy}
                  className="flex items-center space-x-1.5 text-luxury-navy hover:text-gold-accent transition-colors cursor-pointer"
                >
                  <Share2 className="h-4 w-4" />
                  <span>Secure Share</span>
                </button>
              </div>

              {/* Rich Typography Paragraphs */}
              <div className="prose max-w-none text-gray-700 space-y-5 leading-relaxed text-sm font-sans">
                <p className="font-serif text-lg text-luxury-navy leading-relaxed italic first-letter:text-5xl first-letter:font-bold first-letter:font-serif first-letter:float-left first-letter:mr-3 first-letter:text-gold-accent">
                  {blog.excerpt}
                </p>
                <p className="mt-4">{blog.content}</p>
                <p>
                  As we project market scenarios into the decade ahead, we expect the definition of premier real estate assets to lean heavily into environmental isolation, automated energy independence, and private perimeter security grids. Our advisory partners remain equipped to audit prospective layouts under strict confidentiality.
                </p>
                <blockquote className="border-l-4 border-gold-accent bg-gray-50/80 p-5 rounded-r-2xl font-serif text-sm italic text-luxury-navy my-6">
                  "discretion is not a standard service layer; it is the entire foundation upon which ultra-high-value legacy property transactions operate."
                </blockquote>
                <p>
                  For personalized queries regarding off-market acquisitions, private family trusts, or high-end municipal tax routing, please contact Charles Belmont or Victoria Vance at our primary offices to arrange a private consultation session.
                </p>
              </div>

              {/* Reading Completion Footer */}
              <div className="mt-10 border-t border-gray-100 pt-8 flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <BookOpen className="h-4.5 w-4.5 text-gold-accent" />
                  <span className="font-sans text-xs font-bold uppercase tracking-wider text-luxury-navy">PrimeNest Executive Library</span>
                </div>

                <button
                  id="close-reading-deck-btn"
                  onClick={onClose}
                  className="rounded-full bg-luxury-navy hover:bg-gold-accent hover:text-luxury-navy px-6 py-2.5 font-sans text-xs font-bold tracking-widest uppercase text-white transition-colors cursor-pointer"
                >
                  Close Reading Deck
                </button>
              </div>

            </div>
          </motion.div>
        </div>
      </div>
    </AnimatePresence>
  );
}
