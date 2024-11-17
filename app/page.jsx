import FaceSeekWidget from "../components/FaceSeekWidget";

const REF = process.env.NEXT_PUBLIC_FACESEEK_REF || "YOURCODE";

export default function Page() {
  return (
    <main style={{ maxWidth: 720, margin: "2rem auto", padding: "0 1rem" }}>
      <h1>Fake listing or real landlord?</h1>
      <p>Scam listings reuse photos of real homes and real agents. Check before you pay a deposit.</p>
      <FaceSeekWidget kind="face" refCode={REF} />
      <p><small>Never pay a deposit before seeing the place in person.</small></p>
    </main>
  );
}
