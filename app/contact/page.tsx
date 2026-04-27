export default function Contact() {
  return (
    <main className="max-w-xl mx-auto px-4 py-16">

      <h1 className="text-3xl font-bold mb-8 text-center">
        Contact Us
      </h1>

      <form className="space-y-4">

        <input
          placeholder="Your Name"
          className="w-full p-3 rounded bg-[#0f172a]"
        />

        <input
          placeholder="Email"
          className="w-full p-3 rounded bg-[#0f172a]"
        />

        <textarea
          placeholder="Message"
          className="w-full p-3 rounded bg-[#0f172a]"
        />

        <button className="bg-blue-600 px-6 py-3 rounded-xl w-full">
          Send Message
        </button>

      </form>

    </main>
  );
}