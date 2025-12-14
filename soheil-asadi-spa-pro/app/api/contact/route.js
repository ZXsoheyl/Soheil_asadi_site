import { NextResponse } from 'next/server'

export async function POST(req){
  const data = await req.formData()
  const text = `Name: ${data.get('name')}\nPhone: ${data.get('phone')}\nMessage: ${data.get('message')}`

  await fetch(`https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/sendMessage`,{
    method:'POST',
    headers:{'Content-Type':'application/json'},
    body: JSON.stringify({ chat_id: process.env.TELEGRAM_CHAT_ID, text })
  })

  return NextResponse.json({ok:true})
}
