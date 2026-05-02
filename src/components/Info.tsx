import Image from "next/image";

export default function Info() {
  return (
    <section className="p-10 flex flex-col md:flex-row items-center gap-6">
      <Image
        src="/time2.jpg"
        alt="Info"
        width={400}
        height={300}
        className="rounded"
      />

      <div>
        <h2 className="text-2xl font-bold mb-4">
          Why Time-Based Greetings?
        </h2>

        <p className="text-gray-600">
          Time-based greetings make user experience more personal and engaging.
          It adapts based on the user's local time automatically.
        </p>
      </div>
    </section>
  );
}