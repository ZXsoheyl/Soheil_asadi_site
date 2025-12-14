'use client'
import { useState } from 'react'

export default function Contact(){
  const [ok,setOk] = useState(false)

  async function submit(e){
    e.preventDefault()
    const form = new FormData(e.target)
    await fetch('/api/contact',{method:'POST',body:form})
    setOk(true)
  }

  return (
    <section className="p-12">
      <h2 className="text-3xl font-bold mb-6 text-center">تماس</h2>
      {ok && <p className="text-green-600 text-center mb-4">پیام ارسال شد</p>}
      <form onSubmit={submit} className="max-w-md mx-auto space-y-4">
        <input required name="name" placeholder="نام" className="w-full p-3 border rounded"/>
        <input required name="phone" placeholder="شماره تماس" className="w-full p-3 border rounded"/>
        <textarea required name="message" placeholder="پیام" className="w-full p-3 border rounded"/>
        <button className="w-full bg-teal-600 text-white py-3 rounded">ارسال</button>
      </form>
    </section>
  )
}
