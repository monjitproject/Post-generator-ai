export default function Contact() {
  return (
    <div className="max-w-4xl mx-auto space-y-8 py-12">
      <div className="space-y-4">
        <h1 className="text-4xl font-bold">Contact Us</h1>
        <p className="text-xl text-muted-foreground">
          Have questions? We'd love to hear from you. Reach out anytime.
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-2">
        <div className="space-y-6">
          <div>
            <h2 className="text-2xl font-bold mb-4">Get in Touch</h2>
            <form className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Name</label>
                <input
                  type="text"
                  className="w-full px-4 py-2 rounded-md border border-input bg-background"
                  placeholder="Your name"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Email</label>
                <input
                  type="email"
                  className="w-full px-4 py-2 rounded-md border border-input bg-background"
                  placeholder="your@email.com"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Message</label>
                <textarea
                  className="w-full px-4 py-2 rounded-md border border-input bg-background min-h-[120px]"
                  placeholder="Your message..."
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full px-4 py-2 rounded-md bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>

        <div className="space-y-6">
          <div>
            <h3 className="text-lg font-bold mb-2">Email Support</h3>
            <p className="text-muted-foreground">
              <a href="mailto:support@postgeneratorai.com" className="hover:text-primary transition-colors">
                support@postgeneratorai.com
              </a>
            </p>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-2">Business Inquiries</h3>
            <p className="text-muted-foreground">
              <a href="mailto:business@postgeneratorai.com" className="hover:text-primary transition-colors">
                business@postgeneratorai.com
              </a>
            </p>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-2">Response Time</h3>
            <p className="text-muted-foreground">
              We typically respond to all inquiries within 24 hours during business days.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-2">Follow Us</h3>
            <div className="space-y-2">
              <p className="text-muted-foreground">
                <a href="https://instagram.com" className="hover:text-primary transition-colors">
                  Instagram
                </a>
              </p>
              <p className="text-muted-foreground">
                <a href="https://twitter.com" className="hover:text-primary transition-colors">
                  Twitter
                </a>
              </p>
              <p className="text-muted-foreground">
                <a href="https://linkedin.com" className="hover:text-primary transition-colors">
                  LinkedIn
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
