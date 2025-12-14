export default async function Prices(){
  const res = await fetch(process.env.NEXT_PUBLIC_SITE_URL + '/api/prices', { cache: 'no-store' })
  const data = await res.json()

  return (
    <section className="p-12 bg-gray-100">
      <h2 className="text-3xl font-bold mb-8 text-center">قیمت‌های لحظه‌ای</h2>
      <div className="grid md:grid-cols-4 gap-6">
        {Object.entries(data).map(([k,v])=> (
          <div key={k} className="bg-white p-6 rounded-xl shadow text-center">
            <p className="font-bold">{k}</p>
            <p className="text-2xl mt-2">{v} ریال</p>
          </div>
        ))}
      </div>
    </section>
  )
}
