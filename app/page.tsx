import { Background } from "@/components/background"
import { Snowfall } from "@/components/snowfall"
import { AccessForm } from "@/components/access-form"

export default function Home() {
  return (
    <main className="p-inset h-[100dvh] w-full">
      <div className="relative h-full w-full">
        <Background src="/navidad.jpg" />
        <Snowfall />
        <AccessForm />
      </div>
    </main>
  )
}
