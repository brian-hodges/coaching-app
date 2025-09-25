import React, { useState } from 'react';
import { Athlete } from '../../types';
import { Search, Plus, CreditCard as Edit, Trash2, Filter, Download } from 'lucide-react';

interface AthleteSpreadsheetProps {
  athletes: Athlete[];
  onAthleteUpdate: (athlete: Athlete) => void;
  onAthleteDelete: (id: string) => void;
}

export default function AthleteSpreadsheet({ athletes, onAthleteUpdate, onAthleteDelete }: AthleteSpreadsheetProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editValues, setEditValues] = useState<Partial<Athlete>>({});
  const [sortConfig, setSortConfig] = useState<{ key: keyof Athlete; direction: 'asc' | 'desc' } | null>(null);

  const filteredAthletes = athletes.filter(athlete =>
    athlete.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    athlete.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    athlete.goals.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const sortedAthletes = [...filteredAthletes].sort((a, b) => {
    if (!sortConfig) return 0;
    
    const aValue = a[sortConfig.key];
    const bValue = b[sortConfig.key];
    
    if (aValue < bValue) return sortConfig.direction === 'asc' ? -1 : 1;
    if (aValue > bValue) return sortConfig.direction === 'asc' ? 1 : -1;
    return 0;
  });

  const handleSort = (key: keyof Athlete) => {
    setSortConfig(current => ({
      key,
      direction: current?.key === key && current.direction === 'asc' ? 'desc' : 'asc'
    }));
  };

  const startEdit = (athlete: Athlete) => {
    setEditingId(athlete.id);
    setEditValues(athlete);
  };

  const saveEdit = () => {
    if (editingId && editValues) {
      onAthleteUpdate(editValues as Athlete);
      setEditingId(null);
      setEditValues({});
    }
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditValues({});
  };

  const getProgressColor = (completed: number, total: number) => {
    const percentage = total > 0 ? (completed / total) * 100 : 0;
    if (percentage >= 80) return 'text-emerald-600 bg-emerald-50';
    if (percentage >= 60) return 'text-yellow-600 bg-yellow-50';
    return 'text-red-600 bg-red-50';
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200">
      {/* Toolbar */}
      <div className="p-4 border-b border-gray-200 bg-gray-50">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Search className="h-4 w-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search athletes..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <button className="px-3 py-2 text-gray-600 hover:bg-gray-200 rounded-lg flex items-center space-x-1">
              <Filter className="h-4 w-4" />
              <span>Filter</span>
            </button>
          </div>
          <div className="flex items-center space-x-2">
            <button className="px-3 py-2 text-gray-600 hover:bg-gray-200 rounded-lg flex items-center space-x-1">
              <Download className="h-4 w-4" />
              <span>Export</span>
            </button>
            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center space-x-1">
              <Plus className="h-4 w-4" />
              <span>Add Athlete</span>
            </button>
          </div>
        </div>
      </div>

      {/* Spreadsheet */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              {[
                { key: 'name' as keyof Athlete, label: 'Name' },
                { key: 'email' as keyof Athlete, label: 'Email' },
                { key: 'age' as keyof Athlete, label: 'Age' },
                { key: 'weight' as keyof Athlete, label: 'Weight (lbs)' },
                { key: 'goals' as keyof Athlete, label: 'Goals' },
                { key: 'status' as keyof Athlete, label: 'Status' },
                { key: 'completedWorkouts' as keyof Athlete, label: 'Progress' },
                { key: 'lastWorkout' as keyof Athlete, label: 'Last Workout' }
              ].map(column => (
                <th
                  key={column.key}
                  onClick={() => handleSort(column.key)}
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                >
                  {column.label}
                  {sortConfig?.key === column.key && (
                    <span className="ml-1">{sortConfig.direction === 'asc' ? '↑' : '↓'}</span>
                  )}
                </th>
              ))}
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {sortedAthletes.map((athlete) => (
              <tr key={athlete.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap">
                  {editingId === athlete.id ? (
                    <input
                      type="text"
                      value={editValues.name || ''}
                      onChange={(e) => setEditValues({...editValues, name: e.target.value})}
                      className="w-full px-2 py-1 border rounded focus:ring-blue-500 focus:border-blue-500"
                    />
                  ) : (
                    <div className="text-sm font-medium text-gray-900">{athlete.name}</div>
                  )}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  {editingId === athlete.id ? (
                    <input
                      type="email"
                      value={editValues.email || ''}
                      onChange={(e) => setEditValues({...editValues, email: e.target.value})}
                      className="w-full px-2 py-1 border rounded focus:ring-blue-500 focus:border-blue-500"
                    />
                  ) : (
                    <div className="text-sm text-gray-500">{athlete.email}</div>
                  )}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  {editingId === athlete.id ? (
                    <input
                      type="number"
                      value={editValues.age || ''}
                      onChange={(e) => setEditValues({...editValues, age: Number(e.target.value)})}
                      className="w-20 px-2 py-1 border rounded focus:ring-blue-500 focus:border-blue-500"
                    />
                  ) : (
                    <div className="text-sm text-gray-900">{athlete.age}</div>
                  )}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  {editingId === athlete.id ? (
                    <input
                      type="number"
                      value={editValues.weight || ''}
                      onChange={(e) => setEditValues({...editValues, weight: Number(e.target.value)})}
                      className="w-20 px-2 py-1 border rounded focus:ring-blue-500 focus:border-blue-500"
                    />
                  ) : (
                    <div className="text-sm text-gray-900">{athlete.weight}</div>
                  )}
                </td>
                <td className="px-6 py-4">
                  {editingId === athlete.id ? (
                    <textarea
                      value={editValues.goals || ''}
                      onChange={(e) => setEditValues({...editValues, goals: e.target.value})}
                      className="w-full px-2 py-1 border rounded focus:ring-blue-500 focus:border-blue-500"
                      rows={2}
                    />
                  ) : (
                    <div className="text-sm text-gray-500 max-w-xs truncate">{athlete.goals}</div>
                  )}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                    athlete.status === 'active' 
                      ? 'bg-emerald-100 text-emerald-800' 
                      : 'bg-gray-100 text-gray-800'
                  }`}>
                    {athlete.status}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                    getProgressColor(athlete.completedWorkouts, athlete.totalWorkouts)
                  }`}>
                    {athlete.completedWorkouts}/{athlete.totalWorkouts} 
                    ({Math.round((athlete.completedWorkouts / athlete.totalWorkouts) * 100)}%)
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {athlete.lastWorkout ? new Date(athlete.lastWorkout).toLocaleDateString() : 'Never'}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  {editingId === athlete.id ? (
                    <div className="flex space-x-2">
                      <button
                        onClick={saveEdit}
                        className="text-emerald-600 hover:text-emerald-900"
                      >
                        Save
                      </button>
                      <button
                        onClick={cancelEdit}
                        className="text-gray-600 hover:text-gray-900"
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <div className="flex space-x-2">
                      <button
                        onClick={() => startEdit(athlete)}
                        className="text-blue-600 hover:text-blue-900"
                      >
                        <Edit className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => onAthleteDelete(athlete.id)}
                        className="text-red-600 hover:text-red-900"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}