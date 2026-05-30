import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/sections/PageHero";
import { images } from "@/data/images";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Garden of Wonder—visitor enquiries, group bookings, and more.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero title="Contact Us" subtitle="Get in touch—enquiries, group bookings, and feedback." image={images.pageHeroContact} imageAlt="Contact" />
      <div className="container-wide py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <h2 className="font-display text-2xl font-bold text-gray-900">Get in Touch</h2>
            <p className="mt-4 text-gray-600">
              For general enquiries, group bookings, or feedback, please use the
              details below. We aim to respond within two business days.
            </p>
            <dl className="mt-8 space-y-4">
              <div>
                <dt className="text-sm font-medium text-gray-500">General enquiries</dt>
                <dd className="mt-1 text-gray-900">info@gardenofwonder.example</dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-gray-500">Group bookings</dt>
                <dd className="mt-1 text-gray-900">groups@gardenofwonder.example</dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-gray-500">Phone</dt>
                <dd className="mt-1 text-gray-900">+65 6420 6848</dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-gray-500">Address</dt>
                <dd className="mt-1 text-gray-900">
                  Garden of Wonder<br />
                  18 Marina Gardens Drive<br />
                  Singapore 018953
                </dd>
              </div>
              <Link
                href="/visit#getting-here"
                className="inline-block mt-2 text-brand-purple font-semibold hover:underline"
              >
                Directions &amp; Parking &rarr;
              </Link>
            </dl>
          </div>
          <div className="rounded-xl bg-gray-50 border border-gray-200 p-8">
            <h2 className="font-display text-2xl font-bold text-gray-900">Send a Message</h2>
            <form className="mt-6 space-y-4" action="#" method="post">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700">
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  className="mt-1 block w-full rounded-lg border border-gray-200 px-4 py-2 text-gray-900 focus:border-brand-purple focus:ring-1 focus:ring-brand-purple"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  className="mt-1 block w-full rounded-lg border border-gray-200 px-4 py-2 text-gray-900 focus:border-brand-purple focus:ring-1 focus:ring-brand-purple"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  required
                  className="mt-1 block w-full rounded-lg border border-gray-200 px-4 py-2 text-gray-900 focus:border-brand-purple focus:ring-1 focus:ring-brand-purple"
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-xl bg-brand-purple px-6 py-3 font-medium text-white hover:bg-brand-purple-light focus:outline-none focus:ring-2 focus:ring-brand-purple focus:ring-offset-2"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
        <div className="mt-16 pt-16 border-t border-gray-200">
          <Link
            href="/visit"
            className="inline-flex items-center justify-center h-12 px-8 bg-brand-purple text-white font-semibold hover:bg-brand-purple-light transition-colors"
          >
            Plan Your Visit
          </Link>
        </div>
      </div>
    </>
  );
}
