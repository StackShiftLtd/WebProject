'use client'

import { useState } from 'react'
import Link from 'next/link'
import { UserTable } from '@/components/user-table'
import { LogOut, Menu, X, Home, Users, ShoppingBag, BarChart3 } from 'lucide-react'

export default function AdminDashboardPage() {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [activeTab, setActiveTab] = useState('overview')

  const stats = [
    { label: 'Total Users', value: '2,543', change: '+12%' },
    { label: 'Total Orders', value: '1,284', change: '+8%' },
    { label: 'Revenue', value: '$45,230', change: '+23%' },
    { label: 'Avg Order Value', value: '$95.20', change: '+5%' },
  ]

  return (
    <main className="min-h-screen bg-background flex">
      {/* Sidebar */}
      <aside
        className={`${
          sidebarOpen ? 'w-64' : 'w-20'
        } bg-primary text-primary-foreground transition-all duration-300 flex flex-col fixed h-screen md:relative md:translate-x-0 z-40`}
      >
        {/* Logo */}
        <div className="h-16 flex items-center justify-between px-6 border-b border-primary-foreground/20">
          <span className={`font-serif text-xl font-normal ${sidebarOpen ? '' : 'hidden'}`}>
            ADMIN
          </span>
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="md:hidden p-2"
          >
            {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 py-8 space-y-2 px-4">
          {[
            { icon: Home, label: 'Overview', id: 'overview' },
            { icon: Users, label: 'Users', id: 'users' },
            { icon: ShoppingBag, label: 'Orders', id: 'orders' },
            { icon: BarChart3, label: 'Analytics', id: 'analytics' },
          ].map(({ icon: Icon, label, id }) => (
            <button
              key={id}
              onClick={() => {
                setActiveTab(id)
                setSidebarOpen(false) // Close on mobile
              }}
              className={`w-full flex items-center gap-3 px-4 py-2 rounded transition ${
                activeTab === id ? 'bg-primary-foreground/20' : 'hover:bg-primary-foreground/10'
              }`}
            >
              <Icon size={20} />
              <span className={sidebarOpen ? '' : 'hidden'}>{label}</span>
            </button>
          ))}
        </nav>

        {/* Logout */}
        <div className="px-4 py-4 border-t border-primary-foreground/20">
          <button className="w-full flex items-center gap-3 px-4 py-2 rounded hover:bg-primary-foreground/10 transition">
            <LogOut size={20} />
            <span className={sidebarOpen ? '' : 'hidden'}>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col md:ml-0">
        {/* Header */}
        <header className="bg-card border-b border-border h-16 flex items-center justify-between px-6 sticky top-0 z-30">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="md:hidden p-2 hover:bg-secondary rounded transition"
            >
              <Menu size={20} className="text-foreground" />
            </button>
            <h1 className="font-serif text-xl font-normal text-foreground">
              {activeTab === 'overview' && 'Dashboard Overview'}
              {activeTab === 'users' && 'Users Management'}
              {activeTab === 'orders' && 'Orders'}
              {activeTab === 'analytics' && 'Analytics'}
            </h1>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-2 px-4 py-2 bg-secondary rounded">
              <p className="text-sm text-foreground">Admin User</p>
            </div>
          </div>
        </header>

        {/* Content */}
        <div className="flex-1 overflow-auto p-4 md:p-8">
          {activeTab === 'overview' && (
            <div className="space-y-8">
              {/* Stats Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="bg-card border border-border rounded p-6 space-y-2"
                  >
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                    <p className="font-serif text-3xl font-normal text-foreground">
                      {stat.value}
                    </p>
                    <p className="text-sm text-green-600 font-medium">{stat.change} from last month</p>
                  </div>
                ))}
              </div>

              {/* Recent Activity */}
              <div className="bg-card border border-border rounded p-6">
                <h2 className="font-serif text-xl font-normal text-foreground mb-6">
                  Recent Activity
                </h2>
                <div className="space-y-4">
                  {[
                    { action: 'New order received', time: '2 minutes ago', type: 'order' },
                    { action: 'User registered', time: '15 minutes ago', type: 'user' },
                    { action: 'Product restocked', time: '1 hour ago', type: 'product' },
                    { action: 'Return processed', time: '3 hours ago', type: 'return' },
                  ].map((item, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between py-3 border-b border-border last:border-0"
                    >
                      <div>
                        <p className="text-foreground font-medium">{item.action}</p>
                        <p className="text-sm text-muted-foreground">{item.time}</p>
                      </div>
                      <div className="text-xs font-medium px-3 py-1 rounded bg-secondary">
                        {item.type}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'users' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-serif text-2xl font-normal text-foreground">
                    Customer Management
                  </h2>
                  <p className="text-muted-foreground text-sm mt-1">
                    Manage and view all customer accounts
                  </p>
                </div>
                <button
  onClick={async () => {
    const name = prompt('Enter Name')
    if (!name) return

    const email = prompt('Enter Email')
    if (!email) return

    try {
      await fetch('http://localhost:5000/users', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name,
          email,
          joinDate: new Date().toISOString().split('T')[0],
          orders: 0,
          totalSpent: 0,
          status: 'active',
        }),
      })

      window.location.reload()
    } catch (error) {
      console.error(error)
      alert('Failed to add user')
    }
  }}
  className="bg-primary text-primary-foreground px-6 py-2 rounded hover:bg-primary/90 transition font-medium"
>
  Add User
</button>
              </div>

              {/* Filters */}
              <div className="flex gap-3 flex-wrap">
                <input
                  type="text"
                  placeholder="Search customers..."
                  className="px-4 py-2 border border-border rounded bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:border-foreground"
                />
                <select className="px-4 py-2 border border-border rounded bg-background text-foreground focus:outline-none focus:border-foreground">
                  <option>All Status</option>
                  <option>Active</option>
                  <option>Inactive</option>
                </select>
              </div>

              {/* Users Table */}
              <UserTable />
            </div>
          )}

          {activeTab === 'orders' && (
            <div className="bg-card border border-border rounded p-6">
              <h2 className="font-serif text-xl font-normal text-foreground mb-6">
                Orders Module
              </h2>
              <p className="text-muted-foreground">
                Orders management features coming soon...
              </p>
            </div>
          )}

          {activeTab === 'analytics' && (
            <div className="bg-card border border-border rounded p-6">
              <h2 className="font-serif text-xl font-normal text-foreground mb-6">
                Analytics
              </h2>
              <p className="text-muted-foreground">
                Advanced analytics and reporting features coming soon...
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 md:hidden z-30"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </main>
  )
}
