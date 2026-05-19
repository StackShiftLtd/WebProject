'use client'

import { useState } from 'react'
import { Trash2, Edit2, Mail, MapPin } from 'lucide-react'

interface User {
  id: string
  name: string
  email: string
  joinDate: string
  orders: number
  totalSpent: number
  status: 'active' | 'inactive'
}

interface UserTableProps {
  users?: User[]
}

const DEFAULT_USERS: User[] = [
  {
    id: '1',
    name: 'Sarah Johnson',
    email: 'sarah@example.com',
    joinDate: '2024-01-15',
    orders: 5,
    totalSpent: 450.00,
    status: 'active',
  },
  {
    id: '2',
    name: 'Emily Chen',
    email: 'emily@example.com',
    joinDate: '2024-02-20',
    orders: 3,
    totalSpent: 280.00,
    status: 'active',
  },
  {
    id: '3',
    name: 'Jessica Martinez',
    email: 'jessica@example.com',
    joinDate: '2024-03-10',
    orders: 8,
    totalSpent: 720.50,
    status: 'active',
  },
  {
    id: '4',
    name: 'Amanda Wilson',
    email: 'amanda@example.com',
    joinDate: '2024-01-25',
    orders: 2,
    totalSpent: 125.00,
    status: 'inactive',
  },
  {
    id: '5',
    name: 'Rachel Brown',
    email: 'rachel@example.com',
    joinDate: '2024-04-05',
    orders: 6,
    totalSpent: 580.00,
    status: 'active',
  },
]

export function UserTable({ users = DEFAULT_USERS }: UserTableProps) {
  const [selectedUsers, setSelectedUsers] = useState<string[]>([])

  const handleSelectAll = () => {
    if (selectedUsers.length === users.length) {
      setSelectedUsers([])
    } else {
      setSelectedUsers(users.map((u) => u.id))
    }
  }

  const handleSelectUser = (id: string) => {
    setSelectedUsers((prev) =>
      prev.includes(id) ? prev.filter((uid) => uid !== id) : [...prev, id]
    )
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    })
  }

  return (
    <div className="border border-border rounded overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-secondary/30">
            <tr className="border-b border-border">
              <th className="px-6 py-4 text-left">
                <input
                  type="checkbox"
                  checked={selectedUsers.length === users.length && users.length > 0}
                  onChange={handleSelectAll}
                  className="w-4 h-4 rounded"
                />
              </th>
              <th className="px-6 py-4 text-left text-sm font-serif font-normal text-foreground">
                Customer
              </th>
              <th className="px-6 py-4 text-left text-sm font-serif font-normal text-foreground">
                Email
              </th>
              <th className="px-6 py-4 text-left text-sm font-serif font-normal text-foreground">
                Join Date
              </th>
              <th className="px-6 py-4 text-left text-sm font-serif font-normal text-foreground">
                Orders
              </th>
              <th className="px-6 py-4 text-left text-sm font-serif font-normal text-foreground">
                Total Spent
              </th>
              <th className="px-6 py-4 text-left text-sm font-serif font-normal text-foreground">
                Status
              </th>
              <th className="px-6 py-4 text-left text-sm font-serif font-normal text-foreground">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {users.map((user, index) => (
              <tr
                key={user.id}
                className={`border-b border-border hover:bg-secondary/20 transition ${
                  index % 2 === 0 ? '' : 'bg-secondary/10'
                }`}
              >
                <td className="px-6 py-4">
                  <input
                    type="checkbox"
                    checked={selectedUsers.includes(user.id)}
                    onChange={() => handleSelectUser(user.id)}
                    className="w-4 h-4 rounded"
                  />
                </td>
                <td className="px-6 py-4">
                  <p className="font-medium text-foreground">{user.name}</p>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2 text-muted-foreground text-sm">
                    <Mail size={16} />
                    {user.email}
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-foreground">
                  {formatDate(user.joinDate)}
                </td>
                <td className="px-6 py-4 text-sm text-foreground text-center">
                  {user.orders}
                </td>
                <td className="px-6 py-4 text-sm text-foreground font-medium">
                  ${user.totalSpent.toFixed(2)}
                </td>
                <td className="px-6 py-4">
                  <span
                    className={`px-3 py-1 rounded text-xs font-medium ${
                      user.status === 'active'
                        ? 'bg-green-100 text-green-800'
                        : 'bg-gray-100 text-gray-800'
                    }`}
                  >
                    {user.status}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <button className="p-2 hover:bg-secondary rounded transition">
                      <Edit2 size={16} className="text-foreground" />
                    </button>
                    <button className="p-2 hover:bg-destructive/10 rounded transition">
                      <Trash2 size={16} className="text-destructive" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Table Footer */}
      <div className="px-6 py-4 bg-secondary/10 border-t border-border flex items-center justify-between text-sm text-muted-foreground">
        <p>{selectedUsers.length} of {users.length} selected</p>
        <div className="flex items-center gap-2">
          <button className="px-3 py-1 border border-border rounded hover:bg-secondary transition">
            Previous
          </button>
          <button className="px-3 py-1 border border-border rounded hover:bg-secondary transition">
            Next
          </button>
        </div>
      </div>
    </div>
  )
}
