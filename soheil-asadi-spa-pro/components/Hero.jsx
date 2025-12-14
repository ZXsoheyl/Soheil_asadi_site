export default function Hero(){
  const age = new Date().getFullYear() - 1999
  return (
    <section className="min-h-screen flex flex-col justify-center items-center bg-slate-900 text-white text-center">
      <h1 className="text-5xl font-bold mb-4">سهیل اسدی</h1>
      <p className="mb-2">Soheil Asadi</p>
      <p className="mb-2">سن: {age}</p>
      <p className="text-teal-400">Network • Web • AI Engineer</p>
    </section>
  )
}
