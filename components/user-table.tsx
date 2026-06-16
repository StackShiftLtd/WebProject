'use client'

import { useState, useEffect } from 'react'
import axios from 'axios'
import { Trash2, Edit2, Mail } from 'lucide-react'

interface User {
  id: number
  name: string
  email: string
  joinDate: string
  orders: number
  totalSpent: number
  status: 'active' | 'inactive'
}

export function UserTable() {
  const [users, setUsers] = useState<User[]>([])
  const [selectedUsers, setSelectedUsers] = useState<number[]>([])

  useEffect(() => {
    fetchUsers()
  }, [])

  const fetchUsers = async () => {
    try {
      const response = await axios.get('http://localhost:5000/users')
      setUsers(response.data)
    } catch (error) {
      console.error('Error fetching users:', error)
    }
  }
  const deleteUser = async (id: number) => {
  const confirmed = window.confirm(
    'Are you sure you want to delete this user?'
  )

  if (!confirmed) return

  try {
    await axios.delete(`http://localhost:5000/users/${id}`)

    fetchUsers()
  } catch (error) {
    console.error('Delete failed:', error)
  }
}
const editUser = async (user: User) => {
  const newName = prompt('Edit Name', user.name)
  if (!newName) return

  const newEmail = prompt('Edit Email', user.email)
  if (!newEmail) return

  try {
    await axios.put(`http://localhost:5000/users/${user.id}`, {
      name: newName,
      email: newEmail,
      joinDate: user.joinDate,
      orders: user.orders,
      totalSpent: user.totalSpent,
      status: user.status,
    })

    fetchUsers()
  } catch (error) {
    console.error('Edit failed:', error)
  }
}

  const handleSelectAll = () => {
    if (selectedUsers.length === users.length) {
      setSelectedUsers([])
    } else {
      setSelectedUsers(users.map((u) => u.id))
    }
  }

  const handleSelectUser = (id: number) => {
    setSelectedUsers((prev) =>
      prev.includes(id)
        ? prev.filter((uid) => uid !== id)
        : [...prev, id]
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
                  checked={
                    selectedUsers.length === users.length &&
                    users.length > 0
                  }
                  onChange={handleSelectAll}
                  className="w-4 h-4 rounded"
                />
              </th>

              <th className="px-6 py-4 text-left text-sm font-serif font-normal">
                Customer
              </th>

              <th className="px-6 py-4 text-left text-sm font-serif font-normal">
                Email
              </th>

              <th className="px-6 py-4 text-left text-sm font-serif font-normal">
                Join Date
              </th>

              <th className="px-6 py-4 text-left text-sm font-serif font-normal">
                Orders
              </th>

              <th className="px-6 py-4 text-left text-sm font-serif font-normal">
                Total Spent
              </th>

              <th className="px-6 py-4 text-left text-sm font-serif font-normal">
                Status
              </th>

              <th className="px-6 py-4 text-left text-sm font-serif font-normal">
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
                  <p className="font-medium">{user.name}</p>
                </td>

                <td className="px-6 py-4">
                  <div className="flex items-center gap-2 text-sm">
                    <Mail size={16} />
                    {user.email}
                  </div>
                </td>

                <td className="px-6 py-4 text-sm">
                  {formatDate(user.joinDate)}
                </td>

                <td className="px-6 py-4 text-sm text-center">
                  {user.orders}
                </td>

                <td className="px-6 py-4 text-sm font-medium">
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
                    <button
  onClick={() => editUser(user)}
  className="p-2 hover:bg-secondary rounded transition"
>
  <Edit2 size={16} />
</button>

                    <button
  onClick={() => deleteUser(user.id)}
  className="p-2 hover:bg-destructive/10 rounded transition"
>
  <Trash2 size={16} />
</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="px-6 py-4 bg-secondary/10 border-t border-border flex items-center justify-between text-sm">
        <p>
          {selectedUsers.length} of {users.length} selected
        </p>

        <div className="flex items-center gap-2">
          <button className="px-3 py-1 border border-border rounded">
            Previous
          </button>

          <button className="px-3 py-1 border border-border rounded">
            Next
          </button>
        </div>
      </div>
    </div>
  )
}