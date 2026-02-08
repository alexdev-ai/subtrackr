import { createClient } from '@supabase/supabase-js'
import { NextResponse } from 'next/server'

// This endpoint should be called daily by a cron job
// Set up in vercel.json or use Supabase Edge Functions

export async function GET(request: Request) {
  // Verify cron secret to prevent unauthorized access
  const authHeader = request.headers.get('authorization')
  if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY

  if (!supabaseUrl || !supabaseServiceKey) {
    return NextResponse.json({ error: 'Missing config' }, { status: 500 })
  }

  // Use service role key to access all users' data
  const supabase = createClient(supabaseUrl, supabaseServiceKey)

  // Get all subscriptions that need alerts today
  const { data: renewals, error } = await supabase
    .from('upcoming_renewals')
    .select('*')

  if (error) {
    console.error('Failed to fetch renewals:', error)
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  if (!renewals || renewals.length === 0) {
    return NextResponse.json({ message: 'No renewals to alert', count: 0 })
  }

  // Group by user email for batch sending
  const byUser: Record<string, typeof renewals> = {}
  for (const renewal of renewals) {
    if (!byUser[renewal.user_email]) {
      byUser[renewal.user_email] = []
    }
    byUser[renewal.user_email].push(renewal)
  }

  let sentCount = 0
  const errors: string[] = []

  // Send emails (implement with your email provider)
  for (const [email, userRenewals] of Object.entries(byUser)) {
    try {
      await sendRenewalAlert(email, userRenewals)
      sentCount++
    } catch (err) {
      errors.push(`Failed to send to ${email}: ${err}`)
    }
  }

  return NextResponse.json({
    message: `Sent ${sentCount} renewal alerts`,
    count: sentCount,
    errors: errors.length > 0 ? errors : undefined
  })
}

async function sendRenewalAlert(email: string, renewals: Array<{
  name: string
  amount: number
  currency: string
  next_renewal: string
  days_until_renewal: number
  cancel_url?: string
}>) {
  const resendApiKey = process.env.RESEND_API_KEY
  
  if (!resendApiKey) {
    console.log(`Would send email to ${email}:`, renewals)
    return // Skip if no email provider configured
  }

  const subscriptionList = renewals.map(r => 
    `• ${r.name}: $${r.amount} ${r.currency} (renews in ${r.days_until_renewal} days)${r.cancel_url ? ` - Cancel: ${r.cancel_url}` : ''}`
  ).join('\n')

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${resendApiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: 'SubTrackr <alerts@subtrackr.app>',
      to: email,
      subject: `⏰ ${renewals.length} subscription${renewals.length > 1 ? 's' : ''} renewing soon`,
      text: `Hi there,

Just a heads up - you have subscriptions renewing soon:

${subscriptionList}

Review and manage your subscriptions at: ${process.env.NEXT_PUBLIC_APP_URL || 'https://subtrackr.app'}/dashboard

—
SubTrackr
Stop paying for subscriptions you forgot about.`
    }),
  })

  if (!response.ok) {
    throw new Error(`Resend API error: ${response.status}`)
  }
}
