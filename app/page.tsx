import AnimatedBackground from "../components/AnimatedBackground";
import ButtonDemo from "../components/Buttondemo";
import Todo from "../components/todo";

export default function Page() {
  return (
    <>
      <AnimatedBackground />

      <main className="min-h-screen flex flex-col gap-6 items-center justify-center relative z-10">
        <ButtonDemo />
        <Todo />
      </main>
    </>
  );
}
