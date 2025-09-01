export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-slate-800 mb-4">Privacy Policy</h1>
          <p className="text-lg text-slate-600">Last updated: January 15, 2025</p>
        </div>

        {/* Introduction */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 mb-8">
          <p className="text-slate-600 leading-relaxed">
            This Privacy Policy describes how we collect, use, and protect your personal information when you use our
            services. We are committed to protecting your privacy and ensuring the security of your personal data.
          </p>
        </div>

        {/* Privacy Sections */}
        <div className="space-y-8">
          {/* Section 1 */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
            <div className="flex items-start space-x-4 mb-6">
              <div className="flex-shrink-0 w-8 h-8 bg-slate-800 text-white rounded-full flex items-center justify-center text-sm font-semibold">
                1
              </div>
              <h2 className="text-2xl font-semibold text-slate-800">Information We Collect</h2>
            </div>
            <div className="ml-12 space-y-4">
              <div>
                <h3 className="text-lg font-medium text-slate-800 mb-2">Personal Information</h3>
                <p className="text-slate-600 leading-relaxed">
                  We may collect personal information such as your name, email address, phone number, and billing
                  information when you create an account or make a purchase.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-medium text-slate-800 mb-2">Usage Data</h3>
                <p className="text-slate-600 leading-relaxed">
                  We automatically collect information about how you interact with our services, including IP addresses,
                  browser type, pages visited, and time spent on our platform.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-medium text-slate-800 mb-2">Device Information</h3>
                <p className="text-slate-600 leading-relaxed">
                  We may collect information about the device you use to access our services, including device type,
                  operating system, and unique device identifiers.
                </p>
              </div>
            </div>
          </div>

          {/* Section 2 */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
            <div className="flex items-start space-x-4 mb-6">
              <div className="flex-shrink-0 w-8 h-8 bg-slate-800 text-white rounded-full flex items-center justify-center text-sm font-semibold">
                2
              </div>
              <h2 className="text-2xl font-semibold text-slate-800">How We Use Your Information</h2>
            </div>
            <div className="ml-12">
              <ul className="space-y-3 text-slate-600">
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-slate-800 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  To provide, maintain, and improve our services
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-slate-800 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  To process transactions and send related information
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-slate-800 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  To communicate with you about updates, security alerts, and support messages
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-slate-800 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  To personalize your experience and provide relevant content
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-slate-800 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  To comply with legal obligations and protect our rights
                </li>
              </ul>
            </div>
          </div>

          {/* Section 3 */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
            <div className="flex items-start space-x-4 mb-6">
              <div className="flex-shrink-0 w-8 h-8 bg-slate-800 text-white rounded-full flex items-center justify-center text-sm font-semibold">
                3
              </div>
              <h2 className="text-2xl font-semibold text-slate-800">Information Sharing</h2>
            </div>
            <div className="ml-12 space-y-4">
              <p className="text-slate-600 leading-relaxed">
                We do not sell, trade, or rent your personal information to third parties. We may share your information
                only in the following circumstances:
              </p>
              <ul className="space-y-2 text-slate-600">
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-slate-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  With service providers who assist us in operating our business
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-slate-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  When required by law or to protect our legal rights
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-slate-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  In connection with a business transfer or acquisition
                </li>
              </ul>
            </div>
          </div>

          {/* Section 4 */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
            <div className="flex items-start space-x-4 mb-6">
              <div className="flex-shrink-0 w-8 h-8 bg-slate-800 text-white rounded-full flex items-center justify-center text-sm font-semibold">
                4
              </div>
              <h2 className="text-2xl font-semibold text-slate-800">Cookies and Tracking</h2>
            </div>
            <div className="ml-12 space-y-4">
              <p className="text-slate-600 leading-relaxed">
                We use cookies and similar tracking technologies to enhance your experience on our platform. These
                technologies help us:
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="font-medium text-slate-800 mb-2">Essential Cookies</h4>
                  <p className="text-sm text-slate-600">Required for basic site functionality and security.</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="font-medium text-slate-800 mb-2">Analytics Cookies</h4>
                  <p className="text-sm text-slate-600">Help us understand how visitors use our site.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Section 5 */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
            <div className="flex items-start space-x-4 mb-6">
              <div className="flex-shrink-0 w-8 h-8 bg-slate-800 text-white rounded-full flex items-center justify-center text-sm font-semibold">
                5
              </div>
              <h2 className="text-2xl font-semibold text-slate-800">Data Security</h2>
            </div>
            <div className="ml-12 space-y-4">
              <p className="text-slate-600 leading-relaxed">
                We implement appropriate technical and organizational measures to protect your personal information
                against unauthorized access, alteration, disclosure, or destruction.
              </p>
              <div className="bg-slate-50 p-4 rounded-lg border-l-4 border-slate-800">
                <p className="text-slate-600 text-sm">
                  <strong className="text-slate-800">Security Note:</strong> While we strive to protect your
                  information, no method of transmission over the internet is 100% secure. We cannot guarantee absolute
                  security.
                </p>
              </div>
            </div>
          </div>

          {/* Section 6 */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
            <div className="flex items-start space-x-4 mb-6">
              <div className="flex-shrink-0 w-8 h-8 bg-slate-800 text-white rounded-full flex items-center justify-center text-sm font-semibold">
                6
              </div>
              <h2 className="text-2xl font-semibold text-slate-800">Your Rights</h2>
            </div>
            <div className="ml-12 space-y-4">
              <p className="text-slate-600 leading-relaxed">
                Depending on your location, you may have the following rights regarding your personal information:
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <div className="w-1.5 h-1.5 bg-slate-800 rounded-full"></div>
                    <span className="text-slate-600">Access your personal data</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-1.5 h-1.5 bg-slate-800 rounded-full"></div>
                    <span className="text-slate-600">Correct inaccurate data</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-1.5 h-1.5 bg-slate-800 rounded-full"></div>
                    <span className="text-slate-600">Delete your personal data</span>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <div className="w-1.5 h-1.5 bg-slate-800 rounded-full"></div>
                    <span className="text-slate-600">Restrict data processing</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-1.5 h-1.5 bg-slate-800 rounded-full"></div>
                    <span className="text-slate-600">Data portability</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-1.5 h-1.5 bg-slate-800 rounded-full"></div>
                    <span className="text-slate-600">Withdraw consent</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Section 7 */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
            <div className="flex items-start space-x-4 mb-6">
              <div className="flex-shrink-0 w-8 h-8 bg-slate-800 text-white rounded-full flex items-center justify-center text-sm font-semibold">
                7
              </div>
              <h2 className="text-2xl font-semibold text-slate-800">Data Retention</h2>
            </div>
            <div className="ml-12">
              <p className="text-slate-600 leading-relaxed">
                We retain your personal information only for as long as necessary to fulfill the purposes outlined in
                this Privacy Policy, comply with legal obligations, resolve disputes, and enforce our agreements. When
                we no longer need your information, we will securely delete or anonymize it.
              </p>
            </div>
          </div>

          {/* Section 8 */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
            <div className="flex items-start space-x-4 mb-6">
              <div className="flex-shrink-0 w-8 h-8 bg-slate-800 text-white rounded-full flex items-center justify-center text-sm font-semibold">
                8
              </div>
              <h2 className="text-2xl font-semibold text-slate-800">Children's Privacy</h2>
            </div>
            <div className="ml-12">
              <p className="text-slate-600 leading-relaxed">
                Our services are not intended for children under the age of 13. We do not knowingly collect personal
                information from children under 13. If we become aware that we have collected personal information from
                a child under 13, we will take steps to delete such information promptly.
              </p>
            </div>
          </div>

          {/* Section 9 */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
            <div className="flex items-start space-x-4 mb-6">
              <div className="flex-shrink-0 w-8 h-8 bg-slate-800 text-white rounded-full flex items-center justify-center text-sm font-semibold">
                9
              </div>
              <h2 className="text-2xl font-semibold text-slate-800">Changes to This Policy</h2>
            </div>
            <div className="ml-12">
              <p className="text-slate-600 leading-relaxed">
                We may update this Privacy Policy from time to time to reflect changes in our practices or applicable
                laws. We will notify you of any material changes by posting the updated policy on our website and
                updating the "Last updated" date. Your continued use of our services after such changes constitutes
                acceptance of the updated policy.
              </p>
            </div>
          </div>
        </div>

        {/* Contact Information */}
        <div className="bg-slate-800 rounded-lg p-8 mt-12">
          <div className="flex items-start space-x-4 mb-6">
            <div className="flex-shrink-0 w-8 h-8 bg-white text-slate-800 rounded-full flex items-center justify-center text-sm font-semibold">
              ?
            </div>
            <h2 className="text-2xl font-semibold text-white">Contact Us About Privacy</h2>
          </div>

          <p className="text-gray-300 mb-6 ml-12">
            If you have any questions about this Privacy Policy or our data practices, please contact us:
          </p>

          <div className="bg-white rounded-lg p-6 ml-12">
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-6 h-6 bg-slate-800 text-white rounded flex items-center justify-center text-xs font-semibold">
                  E
                </div>
                <div>
                  <p className="text-sm text-slate-600 font-medium">Email</p>
                  <p className="text-slate-800">privacy@company.com</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <div className="w-6 h-6 bg-slate-800 text-white rounded flex items-center justify-center text-xs font-semibold">
                  P
                </div>
                <div>
                  <p className="text-sm text-slate-600 font-medium">Phone</p>
                  <p className="text-slate-800">+1 (555) 123-4567</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <div className="w-6 h-6 bg-slate-800 text-white rounded flex items-center justify-center text-xs font-semibold">
                  A
                </div>
                <div>
                  <p className="text-sm text-slate-600 font-medium">Address</p>
                  <p className="text-slate-800">
                    123 Privacy Street, Suite 456
                    <br />
                    Data City, DC 12345
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <div className="w-6 h-6 bg-slate-800 text-white rounded flex items-center justify-center text-xs font-semibold">
                  H
                </div>
                <div>
                  <p className="text-sm text-slate-600 font-medium">Response Time</p>
                  <p className="text-slate-800">We respond to privacy inquiries within 30 days</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
