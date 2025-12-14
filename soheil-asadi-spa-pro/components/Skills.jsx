export default function Skills(){
  const skills = [
    {fa:"شبکه", en:"Networking"},
    {fa:"طراحی وب", en:"Web Design"},
    {fa:"هوش مصنوعی", en:"Artificial Intelligence"},
  ]
  return (
    <section className="p-12">
      <h2 className="text-3xl font-bold mb-8 text-center">تخصص‌ها</h2>
      <div className="grid md:grid-cols-3 gap-6">
        {skills.map((s,i)=>(
          <div key={i} className="p-6 bg-white rounded-xl shadow">
            <h3 className="font-bold text-xl">{s.fa}</h3>
            <p className="text-gray-500">{s.en}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
