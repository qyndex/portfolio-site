export default function Contact() {
  return (
    <section className="py-20 px-8 bg-gray-100">
      <h2 className="text-3xl font-bold mb-8">Contact</h2>
      <form className="max-w-md space-y-4">
        <input type="text" placeholder="Name" className="w-full border rounded p-2" />
        <input type="email" placeholder="Email" className="w-full border rounded p-2" />
        <textarea placeholder="Message" rows={4} className="w-full border rounded p-2" />
        <button type="submit" className="bg-indigo-600 text-white px-6 py-2 rounded">Send</button>
      </form>
    </section>
  );
}
