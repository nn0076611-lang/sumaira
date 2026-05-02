export default function Contact() {
  return (
    <div className="max-w-md mx-auto p-10">
      <h1 className="text-3xl font-bold mb-4 text-center">
        Contact Us
      </h1>

      <form className="flex flex-col gap-4">
        <input type="text" placeholder="Name" className="p-2 border rounded" />
        <input type="email" placeholder="Email" className="p-2 border rounded" />
        <textarea placeholder="Message" className="p-2 border rounded" />

        <button className="bg-black text-white p-2 rounded">
          Send
        </button>
      </form>
    </div>
  );
}