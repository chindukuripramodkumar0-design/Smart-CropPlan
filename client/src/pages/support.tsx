import { LifeBuoy, Mail, Phone, MessageCircle } from "lucide-react";

export default function Support() {
  return (
    <div className="max-w-4xl mx-auto flex flex-col gap-8">
      <div className="text-center py-10">
        <div className="w-20 h-20 rounded-[2rem] bg-primary/10 flex items-center justify-center mx-auto mb-6 transform rotate-3">
          <LifeBuoy className="w-10 h-10 text-primary" />
        </div>
        <h1 className="text-4xl font-display font-bold mb-4">How can we help you?</h1>
        <p className="text-lg text-muted-foreground">Our support team is ready to assist you with any questions about the Smart Crop Planner.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div className="glass-card p-8 rounded-[2rem] text-center hover:-translate-y-1 transition-transform">
          <MessageCircle className="w-8 h-8 text-primary mx-auto mb-4" />
          <h3 className="font-bold text-xl mb-2">Live Chat</h3>
          <p className="text-muted-foreground text-sm mb-4">Chat with our agricultural experts online.</p>
          <button className="font-bold text-primary hover:underline">Start Chat</button>
        </div>
        <div className="glass-card p-8 rounded-[2rem] text-center hover:-translate-y-1 transition-transform">
          <Phone className="w-8 h-8 text-primary mx-auto mb-4" />
          <h3 className="font-bold text-xl mb-2">Phone Call</h3>
          <p className="text-muted-foreground text-sm mb-4">Call us directly toll-free anytime.</p>
          <button className="font-bold text-primary hover:underline">1800-123-4567</button>
        </div>
        <div className="glass-card p-8 rounded-[2rem] text-center hover:-translate-y-1 transition-transform">
          <Mail className="w-8 h-8 text-primary mx-auto mb-4" />
          <h3 className="font-bold text-xl mb-2">Email</h3>
          <p className="text-muted-foreground text-sm mb-4">Drop us a line and we'll reply in 24 hours.</p>
          <button className="font-bold text-primary hover:underline">support@smartcrop.io</button>
        </div>
      </div>

      <div className="glass-card p-8 md:p-12 rounded-[2.5rem]">
        <h2 className="text-2xl font-bold mb-6">Send a Message</h2>
        <form className="flex flex-col gap-5" onSubmit={e => { e.preventDefault(); alert("Message sent successfully!"); }}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-semibold pl-1">Your Name</label>
              <input required className="w-full px-4 py-3 rounded-xl bg-white/50 focus:ring-2 focus:ring-primary/20 focus:outline-none transition-all" placeholder="John Doe" />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-semibold pl-1">Phone Number</label>
              <input required className="w-full px-4 py-3 rounded-xl bg-white/50 focus:ring-2 focus:ring-primary/20 focus:outline-none transition-all" placeholder="+91 9876543210" />
            </div>
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-semibold pl-1">Subject</label>
            <input required className="w-full px-4 py-3 rounded-xl bg-white/50 focus:ring-2 focus:ring-primary/20 focus:outline-none transition-all" placeholder="E.g. Issue with Marketplace Listing" />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-semibold pl-1">Message</label>
            <textarea required rows={4} className="w-full px-4 py-3 rounded-xl bg-white/50 focus:ring-2 focus:ring-primary/20 focus:outline-none transition-all resize-none" placeholder="Describe how we can help..." />
          </div>
          <button type="submit" className="mt-4 px-8 py-4 rounded-xl font-bold text-white bg-primary shadow-lg shadow-primary/25 hover:shadow-xl hover:-translate-y-0.5 transition-all self-start">
            Submit Request
          </button>
        </form>
      </div>
    </div>
  );
}
