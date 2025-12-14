import { NextResponse } from 'next/server'

export async function GET(){
  // Placeholder – connect TGJU scraper here
  return NextResponse.json({
    USD: 600000,
    SEKE: 350000000,
    GOLD18: 25000000,
    GOLD24: 33000000
  })
}
