
import React from 'react';
import { Shield, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

const PrivacyPolicy: React.FC = () => {
  return (
    <div className="pt-32 pb-24 bg-slate-50 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link to="/" className="inline-flex items-center gap-2 text-sky-600 font-bold mb-12 hover:gap-3 transition-all">
          <ArrowLeft className="w-5 h-5" /> Back to Home
        </Link>
        
        <div className="bg-white rounded-[3rem] shadow-xl p-8 md:p-16 border border-slate-100">
          <div className="flex items-center gap-4 mb-10">
            <div className="bg-sky-100 p-4 rounded-2xl text-sky-600">
              <Shield className="w-10 h-10" />
            </div>
            <div>
              <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 leading-tight">Privacy Policy</h1>
              <p className="text-lg text-slate-500 font-medium">Lazy Dayz Pool Care</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none space-y-10 text-slate-600 leading-relaxed">
            <section>
              <p className="text-lg">
                Lazy Dayz Pool Care is committed to protecting your privacy and handling your personal information in a responsible and transparent manner. This Privacy Policy explains how we collect, use, store, and protect your personal information in accordance with the <strong>Privacy Act 1988 (Cth)</strong> and the <strong>Australian Privacy Principles (APPs)</strong>.
              </p>
              <p className="mt-4">
                A copy of the Australian Privacy Principles can be found on the website of the Office of the Australian Information Commissioner (OAIC) at <a href="https://www.oaic.gov.au" target="_blank" rel="noopener noreferrer" className="text-sky-600 hover:underline">www.oaic.gov.au</a>.
              </p>
            </section>

            <hr className="border-slate-100" />

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">What Is Personal Information and Why We Collect It</h2>
              <p>
                Personal information is information or an opinion that identifies, or could reasonably identify, an individual. The personal information we may collect includes, but is not limited to:
              </p>
              <ul className="list-disc pl-6 mt-4 space-y-2">
                <li>Full name</li>
                <li>Address</li>
                <li>Email address</li>
                <li>Phone number</li>
              </ul>
              <p className="mt-4">
                We collect personal information for the primary purpose of providing pool cleaning and maintenance services, responding to enquiries, preparing quotes, managing customer relationships, and improving our services. We may also use your information for secondary purposes closely related to the primary purpose, where you would reasonably expect this use.
              </p>
              <p className="mt-4">
                You may opt out of marketing communications at any time by contacting us.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">How We Collect Personal Information</h2>
              <p>
                We collect personal information in a number of ways, including:
              </p>
              <ul className="list-disc pl-6 mt-4 space-y-2">
                <li>Direct contact (phone, email, or in person)</li>
                <li>Online forms submitted through our website</li>
                <li>Correspondence and enquiries</li>
                <li>Publicly available sources</li>
                <li>Cookies and website analytics tools</li>
              </ul>
              <p className="mt-4 italic">
                We do not control or accept responsibility for the privacy practices of third-party websites linked to our site.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">Sensitive Information</h2>
              <p>
                Sensitive information includes details such as racial or ethnic origin, political opinions, religious beliefs, trade union membership, criminal history, or health information.
              </p>
              <p className="mt-4">
                Lazy Dayz Pool Care will only collect or use sensitive information where it is:
              </p>
              <ul className="list-disc pl-6 mt-4 space-y-2">
                <li>Necessary for the primary purpose for which it was obtained</li>
                <li>Used with your consent</li>
                <li>Required or authorised by law</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">Third Parties</h2>
              <p>
                Where reasonable and practical, we will collect personal information directly from you. In some cases, information may be provided to us by third parties. If this occurs, we will take reasonable steps to inform you of the information received.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">Disclosure of Personal Information</h2>
              <p>
                We may disclose your personal information in the following circumstances:
              </p>
              <ul className="list-disc pl-6 mt-4 space-y-2">
                <li>Where you have provided consent</li>
                <li>Where disclosure is required or authorised by law</li>
              </ul>
              <p className="mt-4 font-semibold text-slate-900">
                We do not sell or trade personal information to third parties.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">Security of Personal Information</h2>
              <p>
                We take reasonable steps to protect your personal information from misuse, loss, unauthorised access, modification, or disclosure. Personal information is stored securely and only accessed by authorised personnel.
              </p>
              <p className="mt-4">
                When personal information is no longer required for its original purpose, we will take reasonable steps to destroy or permanently de-identify it. Certain records may be retained for a minimum of 7 years to meet legal and business obligations.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">Access and Correction</h2>
              <p>
                You may request access to the personal information we hold about you and request corrections if necessary. To do so, please contact us in writing.
              </p>
              <p className="mt-4">
                We will not charge a fee for access requests; however, an administrative fee may apply for providing copies of information. Identification may be required before releasing personal information.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">Maintaining Data Accuracy</h2>
              <p>
                We aim to ensure that all personal information we hold is accurate, complete, and up to date. If you believe any information we hold about you is incorrect or outdated, please contact us so we can update our records.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">Policy Updates</h2>
              <p>
                This Privacy Policy may be updated from time to time. The most current version will always be available on our website.
              </p>
            </section>

            <section className="bg-slate-50 p-8 rounded-3xl border border-slate-100 mt-12">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">Privacy Enquiries and Complaints</h2>
              <p>
                If you have any questions, concerns, or complaints regarding this Privacy Policy or how your personal information is handled, please contact:
              </p>
              <div className="mt-6 space-y-2">
                <p className="font-bold text-slate-900">Lazy Dayz Pool Care</p>
                <p className="flex items-center gap-2 font-medium text-sky-600">
                  <span className="text-slate-500">📧</span> Ldpoolcare@gmail.com
                </p>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
