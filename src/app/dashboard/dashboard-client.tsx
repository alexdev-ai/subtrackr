'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { User } from '@supabase/supabase-js'
import { 
  CreditCard, 
  Plus, 
  LogOut, 
  TrendingDown, 
  TrendingUp, 
  Bell,
  Calendar,
  Trash2,
  Edit,
  ExternalLink,
  AlertTriangle
} from 'lucide-react'
import { createClient } from '@/lib/supabase/client'
import { Subscription, CATEGORIES } from '@/lib/types'
import { 
  calculateMonthlyAmount, 
  calculateYearlyAmount, 
  getDaysUntilRenewal, 
  formatCurrency 
} from '@/lib/utils'
import { AddSubscriptionModal } from '@/components/AddSubscriptionModal'

interface DashboardClientProps {
  user: User
  initialSubscriptions: Subscription[]
}

export function DashboardClient({ user, initialSubscriptions }: DashboardClientProps) {
  const [subscriptions, setSubscriptions] = useState<Subscription[]>(initialSubscriptions)
  const [showAddModal, setShowAddModal] = useState(false)
  const [editingSub, setEditingSub] = useState<Subscription | null>(null)
  const router = useRouter()
  const supabase = createClient()

  const totalMonthly = subscriptions
    .filter(s => s.is_active)
    .reduce((sum, sub) => sum + calculateMonthlyAmount(sub), 0)

  const totalYearly = subscriptions
    .filter(s => s.is_active)
    .reduce((sum, sub) => sum + calculateYearlyAmount(sub), 0)

  const upcomingRenewals = subscriptions
    .filter(s => s.is_active && getDaysUntilRenewal(s.next_renewal) <= 7 && getDaysUntilRenewal(s.next_renewal) >= 0)

  const handleLogout = async () => {
    await supabase.auth.signOut()
    router.push('/')
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this subscription?')) return
    
    await supabase.from('subscriptions').delete().eq('id', id)
    setSubscriptions(subscriptions.filter(s => s.id !== id))
  }

  const handleSubscriptionAdded = (newSub: Subscription) => {
    setSubscriptions([...subscriptions, newSub])
    setShowAddModal(false)
  }

  const handleSubscriptionUpdated = (updated: Subscription) => {
    setSubscriptions(subscriptions.map(s => s.id === updated.id ? updated : s))
    setEditingSub(null)
  }

  const getCategoryInfo = (category: string) => {
    return CATEGORIES.find(c => c.value === category) || CATEGORIES[CATEGORIES.length - 1]
  }

  const getRenewalBadge = (daysUntil: number) => {
    if (daysUntil < 0) return null
    if (daysUntil === 0) return <span className="badge badge-danger">Today!</span>
    if (daysUntil <= 3) return <span className="badge badge-danger">{daysUntil}d</span>
    if (daysUntil <= 7) return <span className="badge badge-warning">{daysUntil}d</span>
    if (daysUntil <= 14) return <span className="badge badge-success">{daysUntil}d</span>
    return null
  }

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="border-b border-zinc-800">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-indigo-500 flex items-center justify-center">
              <CreditCard className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-xl">SubTrackr</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-zinc-400 text-sm hidden sm:block">
              {user.email}
            </span>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 text-zinc-400 hover:text-white transition"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:inline">Log out</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-8">
        {/* Stats Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="card">
            <div className="flex items-center justify-between mb-2">
              <span className="text-zinc-400 text-sm">Monthly Spend</span>
              <TrendingDown className="w-5 h-5 text-indigo-400" />
            </div>
            <div className="text-3xl font-bold">{formatCurrency(totalMonthly)}</div>
          </div>
          <div className="card">
            <div className="flex items-center justify-between mb-2">
              <span className="text-zinc-400 text-sm">Yearly Spend</span>
              <TrendingUp className="w-5 h-5 text-purple-400" />
            </div>
            <div className="text-3xl font-bold">{formatCurrency(totalYearly)}</div>
          </div>
          <div className="card">
            <div className="flex items-center justify-between mb-2">
              <span className="text-zinc-400 text-sm">Active Subscriptions</span>
              <CreditCard className="w-5 h-5 text-green-400" />
            </div>
            <div className="text-3xl font-bold">{subscriptions.filter(s => s.is_active).length}</div>
          </div>
          <div className="card">
            <div className="flex items-center justify-between mb-2">
              <span className="text-zinc-400 text-sm">Renewing Soon</span>
              <Bell className="w-5 h-5 text-yellow-400" />
            </div>
            <div className="text-3xl font-bold">{upcomingRenewals.length}</div>
          </div>
        </div>

        {/* Upcoming Renewals Alert */}
        {upcomingRenewals.length > 0 && (
          <div className="mb-8 p-4 rounded-lg bg-yellow-500/10 border border-yellow-500/20">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-yellow-400 mt-0.5" />
              <div>
                <h3 className="font-semibold text-yellow-400 mb-1">Upcoming Renewals</h3>
                <p className="text-zinc-400 text-sm">
                  {upcomingRenewals.length} subscription{upcomingRenewals.length > 1 ? 's' : ''} renewing in the next 7 days: {' '}
                  {upcomingRenewals.map(s => s.name).join(', ')}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Subscriptions List */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">Your Subscriptions</h2>
          <button
            onClick={() => setShowAddModal(true)}
            className="btn-primary flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            Add Subscription
          </button>
        </div>

        {subscriptions.length === 0 ? (
          <div className="card text-center py-16">
            <CreditCard className="w-12 h-12 text-zinc-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">No subscriptions yet</h3>
            <p className="text-zinc-400 mb-6">Start tracking your subscriptions to see your spending.</p>
            <button
              onClick={() => setShowAddModal(true)}
              className="btn-primary inline-flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              Add Your First Subscription
            </button>
          </div>
        ) : (
          <div className="grid gap-4">
            {subscriptions.map((sub) => {
              const category = getCategoryInfo(sub.category)
              const daysUntil = getDaysUntilRenewal(sub.next_renewal)
              const monthlyAmount = calculateMonthlyAmount(sub)
              
              return (
                <div 
                  key={sub.id} 
                  className={`card flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${!sub.is_active ? 'opacity-50' : ''}`}
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-lg bg-zinc-800 flex items-center justify-center text-2xl">
                      {category.emoji}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-semibold">{sub.name}</h3>
                        {getRenewalBadge(daysUntil)}
                        {!sub.is_active && <span className="badge bg-zinc-700 text-zinc-400">Inactive</span>}
                      </div>
                      <div className="text-zinc-400 text-sm flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        Renews {new Date(sub.next_renewal).toLocaleDateString()} • {sub.billing_cycle}
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4 sm:gap-6">
                    <div className="text-right">
                      <div className="font-bold text-lg">{formatCurrency(sub.amount)}</div>
                      <div className="text-zinc-500 text-sm">
                        {formatCurrency(monthlyAmount)}/mo
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      {sub.cancel_url && (
                        <a
                          href={sub.cancel_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 rounded-lg hover:bg-zinc-800 text-zinc-400 hover:text-white transition"
                          title="Cancel subscription"
                        >
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      )}
                      <button
                        onClick={() => setEditingSub(sub)}
                        className="p-2 rounded-lg hover:bg-zinc-800 text-zinc-400 hover:text-white transition"
                        title="Edit"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(sub.id)}
                        className="p-2 rounded-lg hover:bg-red-500/10 text-zinc-400 hover:text-red-400 transition"
                        title="Delete"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </main>

      {/* Add/Edit Modal */}
      {(showAddModal || editingSub) && (
        <AddSubscriptionModal
          subscription={editingSub}
          onClose={() => {
            setShowAddModal(false)
            setEditingSub(null)
          }}
          onSave={editingSub ? handleSubscriptionUpdated : handleSubscriptionAdded}
        />
      )}
    </div>
  )
}
