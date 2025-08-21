function Contact() {
  return (
    <section>
      <h1 className="text-2xl font-bold mb-4">Contact Me</h1>
      <div className="bg-white p-4 rounded-xl shadow w-full max-w-md">
        <p className="mb-2">Hi there! What's your name?</p>
        <input
          type="text"
          placeholder="Type your name..."
          className="w-full border rounded px-3 py-2 mb-3"
        />
        <button className="bg-green-500 text-white px-4 py-2 rounded">
          Send
        </button>
      </div>
    </section>
  );
}

export default Contact;
