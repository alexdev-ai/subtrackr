export type Subscription = {
  id: string
  user_id: string
  name: string
  amount: number
  currency: string
  billing_cycle: 'monthly' | 'yearly' | 'weekly' | 'quarterly'
  next_renewal: string
  category: string
  cancel_url?: string
  notes?: string
  alert_days: number
  is_active: boolean
  created_at: string
  updated_at: string
}

export type SubscriptionInsert = Omit<Subscription, 'id' | 'user_id' | 'created_at' | 'updated_at'>

export type Category = 
  | 'streaming'
  | 'software'
  | 'fitness'
  | 'gaming'
  | 'news'
  | 'music'
  | 'cloud'
  | 'food'
  | 'education'
  | 'other'

export const CATEGORIES: { value: Category; label: string; emoji: string }[] = [
  { value: 'streaming', label: 'Streaming', emoji: '📺' },
  { value: 'software', label: 'Software', emoji: '💻' },
  { value: 'fitness', label: 'Fitness', emoji: '💪' },
  { value: 'gaming', label: 'Gaming', emoji: '🎮' },
  { value: 'news', label: 'News', emoji: '📰' },
  { value: 'music', label: 'Music', emoji: '🎵' },
  { value: 'cloud', label: 'Cloud Storage', emoji: '☁️' },
  { value: 'food', label: 'Food & Delivery', emoji: '🍕' },
  { value: 'education', label: 'Education', emoji: '📚' },
  { value: 'other', label: 'Other', emoji: '📦' },
]

export const BILLING_CYCLES: { value: Subscription['billing_cycle']; label: string }[] = [
  { value: 'weekly', label: 'Weekly' },
  { value: 'monthly', label: 'Monthly' },
  { value: 'quarterly', label: 'Quarterly' },
  { value: 'yearly', label: 'Yearly' },
]
