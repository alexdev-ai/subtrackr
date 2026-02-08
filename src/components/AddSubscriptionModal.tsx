'use client'

import { useState } from 'react'
import { X, Loader2 } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'
import { Subscription, SubscriptionInsert, CATEGORIES, BILLING_CYCLES } from '@/lib/types'

interface AddSubscriptionModalProps {
  subscription?: Subscription | null
  onClose: () => void
  onSave: (subscription: Subscription) => void
}

export function AddSubscriptionModal({ subscription, onClose, onSave }: AddSubscriptionModalProps) {
  const isEditing = !!subscription
  
  const [name, setName] = useState(subscription?.name || '')
  const [amount, setAmount] = useState(subscription?.amount?.toString() || '')
  const [currency, setCurrency] = useState(subscription?.currency || 'USD')
  const [billingCycle, setBillingCycle] = useState<SubscriptionInsert['billing_cycle']>(
    subscription?.billing_cycle || 'monthly'
  )
  const [nextRenewal, setNextRenewal] = useState(
    subscription?.next_renewal || new Date().toISOString().split('T')[0]
  )
  const [category, setCategory] = useState(subscription?.category || 'other')
  const [cancelUrl, setCancelUrl] = useState(subscription?.cancel_url || '')
  const [alertDays, setAlertDays] = useState(subscription?.alert_days?.toString() || '7')
  const [isActive, setIsActive] = useState(subscription?.is_active ?? true)
  const [notes, setNotes] = useState(subscription?.notes || '')
  
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const supabase = createClient()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
      setError('Not authenticated')
      setLoading(false)
      return
    }

    const subData = {
      name,
      amount: parseFloat(amount),
      currency,
      billing_cycle: billingCycle,
      next_renewal: nextRenewal,
      category,
      cancel_url: cancelUrl || null,
      alert_days: parseInt(alertDays),
      is_active: isActive,
      notes: notes || null,
      user_id: user.id,
    }

    if (isEditing && subscription) {
      const { data, error } = await supabase
        .from('subscriptions')
        .update(subData)
        .eq('id', subscription.id)
        .select()
        .single()

      if (error) {
        setError(error.message)
        setLoading(false)
      } else {
        onSave(data)
      }
    } else {
      const { data, error } = await supabase
        .from('subscriptions')
        .insert(subData)
        .select()
        .single()

      if (error) {
        setError(error.message)
        setLoading(false)
      } else {
        onSave(data)
      }
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="relative w-full max-w-lg bg-[var(--card)] border border-zinc-800 rounded-xl shadow-2xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-zinc-800">
          <h2 className="text-xl font-bold">
            {isEditing ? 'Edit Subscription' : 'Add Subscription'}
          </h2>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-zinc-800 text-zinc-400 hover:text-white transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {error && (
            <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
              {error}
            </div>
          )}

          <div>
            <label className="block text-sm font-medium mb-2">Subscription Name *</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="input"
              placeholder="Netflix, Spotify, etc."
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">Amount *</label>
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="input"
                placeholder="9.99"
                step="0.01"
                min="0"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Currency</label>
              <select
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
                className="select"
              >
                <option value="USD">USD ($)</option>
                <option value="EUR">EUR (€)</option>
                <option value="GBP">GBP (£)</option>
                <option value="CAD">CAD ($)</option>
                <option value="AUD">AUD ($)</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">Billing Cycle *</label>
              <select
                value={billingCycle}
                onChange={(e) => setBillingCycle(e.target.value as SubscriptionInsert['billing_cycle'])}
                className="select"
              >
                {BILLING_CYCLES.map(cycle => (
                  <option key={cycle.value} value={cycle.value}>{cycle.label}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Next Renewal *</label>
              <input
                type="date"
                value={nextRenewal}
                onChange={(e) => setNextRenewal(e.target.value)}
                className="input"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="select"
            >
              {CATEGORIES.map(cat => (
                <option key={cat.value} value={cat.value}>
                  {cat.emoji} {cat.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Cancel URL (optional)</label>
            <input
              type="url"
              value={cancelUrl}
              onChange={(e) => setCancelUrl(e.target.value)}
              className="input"
              placeholder="https://example.com/cancel"
            />
            <p className="text-zinc-500 text-xs mt-1">Direct link to cancel this subscription</p>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Alert me before renewal</label>
            <select
              value={alertDays}
              onChange={(e) => setAlertDays(e.target.value)}
              className="select"
            >
              <option value="1">1 day before</option>
              <option value="3">3 days before</option>
              <option value="7">7 days before</option>
              <option value="14">14 days before</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Notes (optional)</label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="input min-h-[80px] resize-none"
              placeholder="Any notes about this subscription..."
            />
          </div>

          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              id="isActive"
              checked={isActive}
              onChange={(e) => setIsActive(e.target.checked)}
              className="w-4 h-4 rounded border-zinc-700 bg-zinc-800 text-indigo-500 focus:ring-indigo-500"
            />
            <label htmlFor="isActive" className="text-sm">
              Active subscription (uncheck if canceled but want to keep record)
            </label>
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="btn-secondary flex-1"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="btn-primary flex-1 flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Saving...
                </>
              ) : (
                isEditing ? 'Update' : 'Add Subscription'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
