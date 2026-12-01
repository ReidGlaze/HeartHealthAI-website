"use client"

import { Heart, ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-red-900 to-rose-900 text-white">
      {/* Header */}
      <header className="relative z-10 border-b border-white/10 bg-white/5 backdrop-blur-md">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center space-x-2">
              <Heart className="w-8 h-8 text-red-500" />
              <span className="text-2xl font-bold text-white">HeartHealthAI</span>
            </Link>
            <Link href="/">
              <Button className="bg-red-500 hover:bg-red-600 text-white border-0 px-4 py-2 rounded-lg transition-all duration-200">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Home
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-8 md:p-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Privacy Policy
          </h1>
          
          <p className="text-gray-300 text-lg mb-8">
            Last updated: {new Date().toLocaleDateString()}
          </p>

          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 mb-8">
            <p className="text-gray-200 leading-relaxed italic">
              This privacy policy explains how HeartHealthAI collects, uses, and protects your personal information
              when you use our mobile app and services. We take your privacy seriously and are committed to
              transparency regarding your data.
            </p>
          </div>

          <div className="space-y-8 text-gray-300 leading-relaxed">
            <section>
              <h2 className="text-2xl font-bold text-white mb-4">1. Introduction</h2>
              <p className="mb-4">
                Welcome to HeartHealthAI ("we," "our," or "us"). We are committed to protecting your privacy and ensuring you have a positive experience when using our mobile application ("App"), services, and website (collectively, "Services").
              </p>
              <p>
                This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our Services. Please read this Privacy Policy carefully. By accessing or using our Services, you agree to this Privacy Policy. If you do not agree with the terms of this Privacy Policy, please do not access the Services.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">2. Device Permissions</h2>
              <p className="mb-4">Our App requires certain device permissions to function properly:</p>
              <ul className="space-y-3 mb-6">
                <li className="flex">
                  <span className="mr-2 text-red-400">•</span>
                  <div>
                    <strong className="text-gray-200">Camera Access:</strong> We request access to your device's camera to allow you to take photos of food for analysis. These photos are used to generate heart health scores and nutritional information. Camera access is only used when you explicitly choose to take a photo within the App. We do not access your camera in the background or without your knowledge.
                  </div>
                </li>
                <li className="flex">
                  <span className="mr-2 text-red-400">•</span>
                  <div>
                    <strong className="text-gray-200">Photo Library Access:</strong> We may request access to your photo library if you choose to upload existing food photos instead of taking new ones. We only access the specific photos you select for upload.
                  </div>
                </li>
              </ul>
              <p>You can manage these permissions through your device settings at any time.</p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">3. Information We Collect</h2>
              
              <h3 className="text-xl font-semibold text-gray-200 mb-3">3.1 Information You Provide</h3>
              <p className="mb-4">We may collect the following types of information when you use our Services:</p>
              <ul className="space-y-3 mb-6">
                <li className="flex">
                  <span className="mr-2 text-red-400">•</span>
                  <div>
                    <strong className="text-gray-200">Firebase User ID:</strong> Authentication in the app is anonymous and uses Firebase User ID for identification rather than email addresses.
                  </div>
                </li>
                <li className="flex">
                  <span className="mr-2 text-red-400">•</span>
                  <div>
                    <strong className="text-gray-200">Profile Information:</strong> Information you add to your profile such as dietary preferences, allergies, and food dislikes.
                  </div>
                </li>
                <li className="flex">
                  <span className="mr-2 text-red-400">•</span>
                  <div>
                    <strong className="text-gray-200">Health Information:</strong> Heart Health Scores, Heart Health subscores, food descriptions, and recommendations.
                  </div>
                </li>
                <li className="flex">
                  <span className="mr-2 text-red-400">•</span>
                  <div>
                    <strong className="text-gray-200">Food Images:</strong> Photos of food that you upload or capture using the App for analysis.
                  </div>
                </li>
                <li className="flex">
                  <span className="mr-2 text-red-400">•</span>
                  <div>
                    <strong className="text-gray-200">Chat History:</strong> Conversations you have with our AI assistant.
                  </div>
                </li>
              </ul>
              
              <h3 className="text-xl font-semibold text-gray-200 mb-3">3.2 Information Collected Automatically</h3>
              <p className="mb-4">When you use our Services, we may automatically collect certain information, including:</p>
              <ul className="space-y-3 mb-4">
                <li className="flex">
                  <span className="mr-2 text-red-400">•</span>
                  <div>
                    <strong className="text-gray-200">Device Type:</strong> We collect minimal device information, primarily whether you are using iOS or Android to provide the appropriate app experience.
                  </div>
                </li>
                <li className="flex">
                  <span className="mr-2 text-red-400">•</span>
                  <div>
                    <strong className="text-gray-200">Usage Information:</strong> Basic information about how you use the App, such as features used and interactions with the App.
                  </div>
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">4. How We Use Your Information</h2>
              <p className="mb-4">We use the information we collect for various purposes, including:</p>
              <ul className="space-y-2">
                <li className="flex"><span className="mr-2 text-red-400">•</span><div>Providing, maintaining, and improving our Services</div></li>
                <li className="flex"><span className="mr-2 text-red-400">•</span><div>Personalizing your experience with the App</div></li>
                <li className="flex"><span className="mr-2 text-red-400">•</span><div>Analyzing food images to provide heart health scores and nutritional information</div></li>
                <li className="flex"><span className="mr-2 text-red-400">•</span><div>Generating personalized recommendations based on your dietary preferences and health information</div></li>
                <li className="flex"><span className="mr-2 text-red-400">•</span><div>Responding to your comments, questions, and requests</div></li>
                <li className="flex"><span className="mr-2 text-red-400">•</span><div>Sending you technical notices, updates, security alerts, and administrative messages</div></li>
                <li className="flex"><span className="mr-2 text-red-400">•</span><div>Monitoring and analyzing trends and activities to improve the App</div></li>
                <li className="flex"><span className="mr-2 text-red-400">•</span><div>Protecting the rights and property of HeartHealthAI and others</div></li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">5. AI Services and Data Processing</h2>
              <p className="mb-4">
                Our App uses artificial intelligence services provided by third parties, including OpenAI and Google, to analyze food images and provide personalized recommendations.
              </p>
              <p className="mb-4">
                When you use these features, your data (including food images, food descriptions, Heart Health Scores, Heart Health subscores, and chat messages) is processed by these third-party AI systems through their APIs. We only share the minimum amount of data necessary to provide these services.
              </p>
              <p className="mb-4">
                These third-party AI providers may store and process your data according to their own privacy policies:
              </p>
              <ul className="space-y-2 mb-4">
                <li><a href="https://openai.com/policies/privacy-policy" className="text-red-400 hover:text-red-300 underline">OpenAI Privacy Policy</a></li>
                <li><a href="https://policies.google.com/privacy" className="text-red-400 hover:text-red-300 underline">Google Privacy Policy</a></li>
              </ul>
              <p>
                We have implemented appropriate technical and organizational measures to protect your data during transmission to these third-party services.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">6. Data Sharing and Disclosure</h2>
              <p className="mb-4">We do not sell your personal information to third parties. We may share your information in the following circumstances:</p>
              <ul className="space-y-2">
                <li><strong className="text-gray-200">Service Providers:</strong> We may share your information with third-party vendors, consultants, and other service providers who need access to such information to carry out work on our behalf.</li>
                <li><strong className="text-gray-200">AI Processing:</strong> As described above, we share data with OpenAI and Google to provide AI-powered features.</li>
                <li><strong className="text-gray-200">Compliance with Laws:</strong> We may disclose your information if required to do so by law or in response to valid requests by public authorities.</li>
                <li><strong className="text-gray-200">Business Transfers:</strong> If we are involved in a merger, acquisition, or sale of all or a portion of our assets, your information may be transferred as part of that transaction.</li>
                <li><strong className="text-gray-200">With Your Consent:</strong> We may share your information with third parties when we have your consent to do so.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">7. Data Retention</h2>
              <p className="mb-4">
                We retain your personal information for as long as necessary to provide the Services you have requested, or for other essential purposes such as complying with our legal obligations, resolving disputes, and enforcing our policies.
              </p>
              <p>
                You can request deletion of your account and associated data at any time by contacting us at reid@hearthealthai.app.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">8. Data Security</h2>
              <p>
                We implement appropriate technical and organizational measures to protect the security of your personal information. However, please be aware that no method of transmission over the Internet or method of electronic storage is 100% secure. While we strive to use commercially acceptable means to protect your personal information, we cannot guarantee its absolute security.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">9. Your Rights and Choices</h2>
              <p className="mb-4">Depending on your location, you may have certain rights regarding your personal information, including:</p>
              <ul className="space-y-2 mb-4">
                <li>The right to access personal information we hold about you</li>
                <li>The right to request correction of inaccurate personal information</li>
                <li>The right to request deletion of your personal information</li>
                <li>The right to object to processing of your personal information</li>
                <li>The right to data portability</li>
                <li>The right to withdraw consent</li>
              </ul>
              <p>
                To exercise these rights, please contact us at reid@hearthealthai.app.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">10. Children's Privacy</h2>
              <p>
                Our Services are not intended for children under the age of 13. We do not knowingly collect personal information from children under 13. If you are a parent or guardian and believe that your child has provided us with personal information, please contact us at reid@hearthealthai.app.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">11. California Privacy Rights</h2>
              <p className="mb-4">
                If you are a California resident, you have specific rights regarding your personal information under the California Consumer Privacy Act (CCPA) and the California Privacy Rights Act (CPRA). These include:
              </p>
              <ul className="space-y-2 mb-4">
                <li>The right to know what personal information we collect, use, share, or sell</li>
                <li>The right to delete personal information</li>
                <li>The right to opt-out of the sale of personal information</li>
                <li>The right to non-discrimination for exercising CCPA rights</li>
                <li>The right to limit the use and disclosure of sensitive personal information</li>
              </ul>
              <p>
                To exercise these rights, please contact us at reid@hearthealthai.app.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">12. International Data Transfers</h2>
              <p className="mb-4">
                Your information may be transferred to, and maintained on, computers located outside of your state, province, country, or other governmental jurisdiction where the data protection laws may differ from those in your jurisdiction.
              </p>
              <p>
                If you are located outside the United States and choose to provide information to us, please note that we transfer the information to the United States and process it there. Your consent to this Privacy Policy followed by your submission of such information represents your agreement to that transfer.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">13. Changes to This Privacy Policy</h2>
              <p className="mb-4">
                We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the "Last Updated" date at the top of this Privacy Policy.
              </p>
              <p>
                You are advised to review this Privacy Policy periodically for any changes. Changes to this Privacy Policy are effective when they are posted on this page.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">14. Contact Us</h2>
              <p className="mb-4">
                If you have any questions about this Privacy Policy, please contact us at:
              </p>
              <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
                <p className="mb-2"><strong className="text-gray-200">Email:</strong> reid@hearthealthai.app</p>
                <p className="mb-2"><strong className="text-gray-200">Twin Tip Solutions LLC</strong></p>
                <p className="mb-1">1500 N Grant St Ste N</p>
                <p className="mb-1">Denver, CO 80203</p>
                <p>United States</p>
              </div>
            </section>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-white/5 backdrop-blur-md mt-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-gray-400">
            <p>© 2025 Twin Tip Solutions LLC. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
} 