export default function TermsAndConditions() {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white shadow-lg border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-6 py-12">
          <div className="text-center">
            <h1 className="text-5xl font-bold text-slate-800 mb-4">Terms & Conditions</h1>
            <div className="flex items-center justify-center gap-2 text-slate-600">
              <div className="w-2 h-2 bg-slate-800 rounded-full"></div>
              <p className="text-lg">Last updated: January 15, 2025</p>
              <div className="w-2 h-2 bg-slate-800 rounded-full"></div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-6 py-16">
        <div className="space-y-12">
          {/* Introduction */}
          <section className="bg-white rounded-2xl p-8 shadow-md border border-slate-200 hover:shadow-lg transition-shadow duration-300">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 bg-slate-100 rounded-full flex items-center justify-center">
                <span className="text-slate-800 font-bold text-lg">1</span>
              </div>
              <h2 className="text-3xl font-bold text-slate-800">Introduction</h2>
            </div>
            <p className="text-slate-600 leading-relaxed text-lg">
              Welcome to our website. These terms and conditions outline the rules and regulations for the use of our
              website and services. By accessing this website, we assume you accept these terms and conditions. Do not
              continue to use our website if you do not agree to take all of the terms and conditions stated on this
              page.
            </p>
          </section>

          {/* Definitions */}
          <section className="bg-white rounded-2xl p-8 shadow-md border border-slate-200 hover:shadow-lg transition-shadow duration-300">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 bg-slate-100 rounded-full flex items-center justify-center">
                <span className="text-slate-800 font-bold text-lg">2</span>
              </div>
              <h2 className="text-3xl font-bold text-slate-800">Definitions</h2>
            </div>
            <div className="space-y-4">
              <div className="bg-slate-50 rounded-lg p-4 border-l-4 border-slate-800">
                <p className="text-slate-600 leading-relaxed">
                  <strong className="text-slate-800">"Company"</strong> (referred to as "we", "us", or "our") refers to
                  the owner and operator of this website.
                </p>
              </div>
              <div className="bg-slate-50 rounded-lg p-4 border-l-4 border-slate-800">
                <p className="text-slate-600 leading-relaxed">
                  <strong className="text-slate-800">"User"</strong> (referred to as "you" or "your") refers to any
                  individual or entity accessing or using our services.
                </p>
              </div>
              <div className="bg-slate-50 rounded-lg p-4 border-l-4 border-slate-800">
                <p className="text-slate-600 leading-relaxed">
                  <strong className="text-slate-800">"Service"</strong> refers to the website and all related services
                  provided by the Company.
                </p>
              </div>
            </div>
          </section>

          {/* Use License */}
          <section className="bg-white rounded-2xl p-8 shadow-md border border-slate-200 hover:shadow-lg transition-shadow duration-300">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 bg-slate-100 rounded-full flex items-center justify-center">
                <span className="text-slate-800 font-bold text-lg">3</span>
              </div>
              <h2 className="text-3xl font-bold text-slate-800">Use License</h2>
            </div>
            <p className="text-slate-600 leading-relaxed text-lg mb-6">
              Permission is granted to temporarily download one copy of the materials on our website for personal,
              non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under
              this license you may not:
            </p>
            <div className="grid gap-3">
              <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg border border-slate-200">
                <div className="w-2 h-2 bg-slate-800 rounded-full flex-shrink-0"></div>
                <span className="text-slate-600">modify or copy the materials</span>
              </div>
              <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg border border-slate-200">
                <div className="w-2 h-2 bg-slate-800 rounded-full flex-shrink-0"></div>
                <span className="text-slate-600">
                  use the materials for any commercial purpose or for any public display
                </span>
              </div>
              <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg border border-slate-200">
                <div className="w-2 h-2 bg-slate-800 rounded-full flex-shrink-0"></div>
                <span className="text-slate-600">
                  attempt to reverse engineer any software contained on the website
                </span>
              </div>
              <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg border border-slate-200">
                <div className="w-2 h-2 bg-slate-800 rounded-full flex-shrink-0"></div>
                <span className="text-slate-600">
                  remove any copyright or other proprietary notations from the materials
                </span>
              </div>
            </div>
          </section>

          {/* User Accounts */}
          <section className="bg-white rounded-2xl p-8 shadow-md border border-slate-200 hover:shadow-lg transition-shadow duration-300">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 bg-slate-100 rounded-full flex items-center justify-center">
                <span className="text-slate-800 font-bold text-lg">4</span>
              </div>
              <h2 className="text-3xl font-bold text-slate-800">User Accounts</h2>
            </div>
            <div className="space-y-4">
              <p className="text-slate-600 leading-relaxed text-lg">
                When you create an account with us, you must provide information that is accurate, complete, and current
                at all times. You are responsible for safeguarding the password and for all activities that occur under
                your account.
              </p>
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
                <p className="text-slate-600 leading-relaxed">
                  <strong className="text-slate-800">Important:</strong> You agree not to disclose your password to any
                  third party and to take sole responsibility for activities and actions under your password, whether or
                  not you have authorized such activities.
                </p>
              </div>
            </div>
          </section>

          {/* Prohibited Uses */}
          <section className="bg-white rounded-2xl p-8 shadow-md border border-slate-200 hover:shadow-lg transition-shadow duration-300">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 bg-slate-100 rounded-full flex items-center justify-center">
                <span className="text-slate-800 font-bold text-lg">5</span>
              </div>
              <h2 className="text-3xl font-bold text-slate-800">Prohibited Uses</h2>
            </div>
            <p className="text-slate-600 leading-relaxed text-lg mb-6">You may not use our service:</p>
            <div className="grid gap-3">
              <div className="flex items-start gap-3 p-4 bg-slate-50 rounded-lg border border-slate-200">
                <div className="w-6 h-6 bg-slate-800 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-white text-xs font-bold">×</span>
                </div>
                <span className="text-slate-600">
                  For any unlawful purpose or to solicit others to perform unlawful acts
                </span>
              </div>
              <div className="flex items-start gap-3 p-4 bg-slate-50 rounded-lg border border-slate-200">
                <div className="w-6 h-6 bg-slate-800 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-white text-xs font-bold">×</span>
                </div>
                <span className="text-slate-600">
                  To violate any international, federal, provincial, or state regulations, rules, laws, or local
                  ordinances
                </span>
              </div>
              <div className="flex items-start gap-3 p-4 bg-slate-50 rounded-lg border border-slate-200">
                <div className="w-6 h-6 bg-slate-800 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-white text-xs font-bold">×</span>
                </div>
                <span className="text-slate-600">
                  To infringe upon or violate our intellectual property rights or the intellectual property rights of
                  others
                </span>
              </div>
              <div className="flex items-start gap-3 p-4 bg-slate-50 rounded-lg border border-slate-200">
                <div className="w-6 h-6 bg-slate-800 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-white text-xs font-bold">×</span>
                </div>
                <span className="text-slate-600">
                  To harass, abuse, insult, harm, defame, slander, disparage, intimidate, or discriminate
                </span>
              </div>
              <div className="flex items-start gap-3 p-4 bg-slate-50 rounded-lg border border-slate-200">
                <div className="w-6 h-6 bg-slate-800 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-white text-xs font-bold">×</span>
                </div>
                <span className="text-slate-600">To submit false or misleading information</span>
              </div>
              <div className="flex items-start gap-3 p-4 bg-slate-50 rounded-lg border border-slate-200">
                <div className="w-6 h-6 bg-slate-800 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-white text-xs font-bold">×</span>
                </div>
                <span className="text-slate-600">
                  To upload or transmit viruses or any other type of malicious code
                </span>
              </div>
            </div>
          </section>

          {/* Content */}
          <section className="bg-white rounded-2xl p-8 shadow-md border border-slate-200 hover:shadow-lg transition-shadow duration-300">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 bg-slate-100 rounded-full flex items-center justify-center">
                <span className="text-slate-800 font-bold text-lg">6</span>
              </div>
              <h2 className="text-3xl font-bold text-slate-800">Content</h2>
            </div>
            <div className="space-y-4">
              <p className="text-slate-600 leading-relaxed text-lg">
                Our service allows you to post, link, store, share and otherwise make available certain information,
                text, graphics, videos, or other material. You are responsible for the content that you post to the
                service, including its legality, reliability, and appropriateness.
              </p>
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
                <p className="text-slate-600 leading-relaxed">
                  By posting content to the service, you grant us the right and license to use, modify, publicly
                  perform, publicly display, reproduce, and distribute such content on and through the service.
                </p>
              </div>
            </div>
          </section>

          {/* Privacy Policy */}
          <section className="bg-white rounded-2xl p-8 shadow-md border border-slate-200 hover:shadow-lg transition-shadow duration-300">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 bg-slate-100 rounded-full flex items-center justify-center">
                <span className="text-slate-800 font-bold text-lg">7</span>
              </div>
              <h2 className="text-3xl font-bold text-slate-800">Privacy Policy</h2>
            </div>
            <div className="bg-slate-50 border border-slate-200 rounded-lg p-6">
              <p className="text-slate-600 leading-relaxed text-lg">
                Your privacy is important to us. Our Privacy Policy explains how we collect, use, and protect your
                information when you use our service. By using our service, you agree to the collection and use of
                information in accordance with our Privacy Policy.
              </p>
            </div>
          </section>

          {/* Termination */}
          <section className="bg-white rounded-2xl p-8 shadow-md border border-slate-200 hover:shadow-lg transition-shadow duration-300">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 bg-slate-100 rounded-full flex items-center justify-center">
                <span className="text-slate-800 font-bold text-lg">8</span>
              </div>
              <h2 className="text-3xl font-bold text-slate-800">Termination</h2>
            </div>
            <div className="bg-slate-50 border border-slate-200 rounded-lg p-6">
              <p className="text-slate-600 leading-relaxed text-lg">
                We may terminate or suspend your account immediately, without prior notice or liability, for any reason
                whatsoever, including without limitation if you breach the Terms. Upon termination, your right to use
                the service will cease immediately.
              </p>
            </div>
          </section>

          {/* Disclaimer */}
          <section className="bg-white rounded-2xl p-8 shadow-md border border-slate-200 hover:shadow-lg transition-shadow duration-300">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 bg-slate-100 rounded-full flex items-center justify-center">
                <span className="text-slate-800 font-bold text-lg">9</span>
              </div>
              <h2 className="text-3xl font-bold text-slate-800">Disclaimer</h2>
            </div>
            <div className="bg-slate-50 border border-slate-200 rounded-lg p-6">
              <p className="text-slate-600 leading-relaxed text-lg">
                The information on this website is provided on an "as is" basis. To the fullest extent permitted by law,
                this Company excludes all representations, warranties, conditions and terms relating to our website and
                the use of this website.
              </p>
            </div>
          </section>

          {/* Limitation of Liability */}
          <section className="bg-white rounded-2xl p-8 shadow-md border border-slate-200 hover:shadow-lg transition-shadow duration-300">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 bg-slate-100 rounded-full flex items-center justify-center">
                <span className="text-slate-800 font-bold text-lg">10</span>
              </div>
              <h2 className="text-3xl font-bold text-slate-800">Limitation of Liability</h2>
            </div>
            <div className="bg-slate-50 border border-slate-200 rounded-lg p-6">
              <p className="text-slate-600 leading-relaxed text-lg">
                In no event shall our company, nor its directors, employees, partners, agents, suppliers, or affiliates,
                be liable for any indirect, incidental, special, consequential, or punitive damages, including without
                limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from your use of
                the service.
              </p>
            </div>
          </section>

          {/* Governing Law */}
          <section className="bg-white rounded-2xl p-8 shadow-md border border-slate-200 hover:shadow-lg transition-shadow duration-300">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 bg-slate-100 rounded-full flex items-center justify-center">
                <span className="text-slate-800 font-bold text-lg">11</span>
              </div>
              <h2 className="text-3xl font-bold text-slate-800">Governing Law</h2>
            </div>
            <p className="text-slate-600 leading-relaxed text-lg">
              These Terms shall be interpreted and governed by the laws of the jurisdiction in which our company is
              established, without regard to its conflict of law provisions. Our failure to enforce any right or
              provision of these Terms will not be considered a waiver of those rights.
            </p>
          </section>

          {/* Changes to Terms */}
          <section className="bg-white rounded-2xl p-8 shadow-md border border-slate-200 hover:shadow-lg transition-shadow duration-300">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 bg-slate-100 rounded-full flex items-center justify-center">
                <span className="text-slate-800 font-bold text-lg">12</span>
              </div>
              <h2 className="text-3xl font-bold text-slate-800">Changes to Terms</h2>
            </div>
            <div className="bg-slate-50 border border-slate-200 rounded-lg p-6">
              <p className="text-slate-600 leading-relaxed text-lg">
                We reserve the right, at our sole discretion, to modify or replace these Terms at any time. If a
                revision is material, we will try to provide at least 30 days notice prior to any new terms taking
                effect. What constitutes a material change will be determined at our sole discretion.
              </p>
            </div>
          </section>

          {/* Contact Information */}
          <section className="bg-slate-800 rounded-2xl p-8 shadow-lg text-white">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-lg">13</span>
              </div>
              <h2 className="text-3xl font-bold">Contact Information</h2>
            </div>
            <p className="text-slate-300 leading-relaxed text-lg mb-6">
              If you have any questions about these Terms and Conditions, please contact us at:
            </p>
            <div className="bg-white rounded-xl p-6 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold">@</span>
                </div>
                <div>
                  <p className="text-slate-600 text-sm">Email</p>
                  <p className="text-slate-800 font-semibold">support@yourcompany.com</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold">P</span>
                </div>
                <div>
                  <p className="text-slate-600 text-sm">Phone</p>
                  <p className="text-slate-800 font-semibold">+1 (800) 555-0123</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold">A</span>
                </div>
                <div>
                  <p className="text-slate-600 text-sm">Address</p>
                  <p className="text-slate-800 font-semibold">
                    456 Business Ave, Suite 100
                    <br />
                    New York, NY 10001
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold">H</span>
                </div>
                <div>
                  <p className="text-slate-600 text-sm">Business Hours</p>
                  <p className="text-slate-800 font-semibold">Monday - Friday: 9:00 AM - 6:00 PM EST</p>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-white">
        <div className="max-w-4xl mx-auto px-6 py-12">
          <div className="text-center">
            <div className="w-16 h-1 bg-slate-800 mx-auto mb-6 rounded-full"></div>
            <p className="text-slate-300 text-lg">© 2025 Company Name. All rights reserved.</p>
            <p className="text-slate-500 text-sm mt-2">Designed with care for your legal protection</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
