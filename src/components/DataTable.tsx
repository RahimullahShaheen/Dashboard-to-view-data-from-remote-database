// src/components/DataTable.tsx
import React, { useState, useEffect } from 'react';
import { Search, Filter, ArrowUpDown, ArrowUp, ArrowDown, Users, FileText } from 'lucide-react';
import { User, AssessmentResult, SortConfig, FilterConfig, TableColumn } from '../types';
import { DatabaseService } from '../services/database';
import LoadingSpinner from './LoadingSpinner';
import clsx from 'clsx';
import ResultsReport from './ResultReport';
import { AuthUser } from '../types';
import { AuthService } from '../services/auth';

type DataType = 'users' | 'assessments';
interface RIASECScore {
  R: number;
  I: number;
  A: number;
  S: number;
  E: number;
  C: number;
}
interface dataTableProps {
  currentUser: AuthUser | null;
}
const DataTable: React.FC<dataTableProps> = ({currentUser}) => {
  // Data & UI state
  const [dataType, setDataType] = useState<DataType>('users');
  const [users, setUsers] = useState<User[]>([]);
  const [assessments, setAssessments] = useState<AssessmentResult[]>([]);
  const [filteredUsers, setFilteredUsers] = useState<User[]>([]);
  const [filteredAssessments, setFilteredAssessments] = useState<AssessmentResult[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortConfig, setSortConfig] = useState<SortConfig>({ key: 'id', direction: 'asc' });
  const [filters, setFilters] = useState<FilterConfig[]>([]);
  const [showFilters, setShowFilters] = useState(false);

  // Modal & edit state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [editValues, setEditValues] = useState<Partial<User>>({});

  // Columns
  const userColumns: TableColumn[] = [
    { key: 'id', label: 'ID', sortable: true },
    { key: 'name', label: 'Name', filterable: true },
    { key: 'email', label: 'Email', filterable: true },
    { key: 'age', label: 'Age', sortable: true },
    { key: 'education', label: 'Education', filterable: true },
    { key: 'institute', label: 'Institute', filterable: true },
    { key: 'created_at', label: 'Created At', sortable: true }
  ];
  const assessmentColumns: TableColumn[] = [
    { key: 'id', label: 'ID', sortable: true },
    { key: 'user_id', label: 'User ID', sortable: true },
    { key: 'holland_code', label: 'Holland Code', filterable: true, sortable: true },
    { key: 'riasec_scores', label: 'RIASEC Scores' },
    { key: 'created_at', label: 'Created At', sortable: true }
  ];
  const columns = dataType === 'users' ? userColumns : assessmentColumns;

  // Effects
  useEffect(() => { loadData(); }, [dataType]);
  useEffect(() => { applyFiltersAndSearch(); }, [users, assessments, searchQuery, filters, dataType]);

  const [selectedScores, setSelectedScores] = useState<RIASECScore | null>(null);
  const [isModalOpen1, setIsModalOpen1] = useState(false);
    const showUserResult = async (userId: number) => {
    try {
      const results = await DatabaseService.getAssessmentResultsByUserId(userId);
      if (results.length === 0) {
        alert("No results found for this user.");
        return;
      }
      const result = results[0];
      const safeScores: RIASECScore = {
        R: result.riasec_scores.R ?? 0,
        I: result.riasec_scores.I ?? 0,
        A: result.riasec_scores.A ?? 0,
        S: result.riasec_scores.S ?? 0,
        E: result.riasec_scores.E ?? 0,
        C: result.riasec_scores.C ?? 0,
      };

      setSelectedScores(safeScores);
      setIsModalOpen1(true); // Open the modal
    } catch (error) {
      alert("Failed to fetch results.");
    }
  };

  // Data loading
  const loadData = async () => {
    setLoading(true);
    try {
      if (dataType === 'users') {
        const data = await DatabaseService.getUsers();
        // Default sort by ID ascending
        const sortedUsers = data.slice().sort((a, b) => a.id - b.id);
        setUsers(sortedUsers);
        setFilteredUsers(sortedUsers);
      } else {
        const data = await DatabaseService.getAssessmentResults();
        setAssessments(data);
        setFilteredAssessments(data);
      }
    } catch (err) {
      console.error('Error loading data:', err);
    } finally {
      setLoading(false);
    }
  };

  // Search & filter logic
  const applyFiltersAndSearch = () => {
    if (dataType === 'users') {
      let list = [...users];
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        list = list.filter(u =>
          u.name.toLowerCase().includes(q) ||
          u.email.toLowerCase().includes(q) ||
          (u.education?.toLowerCase().includes(q) ?? false)
        );
      }
      filters.forEach(f => {
        list = list.filter(u =>
          String(u[f.key as keyof User]).toLowerCase().includes(f.value.toLowerCase())
        );
      });
      setFilteredUsers(list);
    } else {
      let list = [...assessments];
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        list = list.filter(a =>
          a.holland_code.toLowerCase().includes(q) ||
          String(a.user_id).includes(q)
        );
      }
      filters.forEach(f => {
        list = list.filter(a =>
          String(a[f.key as keyof AssessmentResult]).toLowerCase().includes(f.value.toLowerCase())
        );
      });
      setFilteredAssessments(list);
    }
  };

  // Sorting
  const handleSort = (key: keyof User | keyof AssessmentResult) => {
    const dir = sortConfig.key === key && sortConfig.direction === 'asc' ? 'desc' : 'asc';
    setSortConfig({ key, direction: dir });
    const compare = (a: any, b: any) => {
      if (typeof a === 'string') return dir === 'asc' ? a.localeCompare(b) : b.localeCompare(a);
      if (typeof a === 'number') return dir === 'asc' ? a - b : b - a;
      return 0;
    };
    if (dataType === 'users') {
      const sorted = [...filteredUsers].sort((a, b) => compare(a[key as keyof User], b[key as keyof User]));
      setFilteredUsers(sorted);
    } else {
      const sorted = [...filteredAssessments].sort((a, b) => compare(a[key as keyof AssessmentResult], b[key as keyof AssessmentResult]));
      setFilteredAssessments(sorted);
    }
  };

  // Filters
  const handleSearch = (q: string) => setSearchQuery(q);
  const addFilter = (key: keyof User | keyof AssessmentResult, value: string) => {
    setFilters(prev => [...prev.filter(f => f.key !== key), { key, value }]);
  };
  const removeFilter = (key: keyof User | keyof AssessmentResult) => {
    setFilters(prev => prev.filter(f => f.key !== key));
  };
  const clearAllFilters = () => { setFilters([]); setSearchQuery(''); };

  // Date & RIASEC formatting
  const formatDate = (s: string) => new Date(s).toLocaleString('en-US', { year:'numeric', month:'short', day:'numeric', hour:'2-digit', minute:'2-digit' });
  const formatRIASECScores = (scores: any) => scores
    ? Object.entries(scores).map(([k,v]) => `${k}: ${v}`).join(', ')
    : 'N/A';

  // Sort icon
  const getSortIcon = (key: keyof User | keyof AssessmentResult) =>
    sortConfig.key !== key ? <ArrowUpDown className="h-4 w-4" /> :
    sortConfig.direction === 'asc' ? <ArrowUp className="h-4 w-4" /> : <ArrowDown className="h-4 w-4" />;

  // Modal handlers
  const openModal = (user: User) => { setSelectedUser(user); setEditValues(user); setIsModalOpen(true); };
  const closeModal = () => { setIsModalOpen(false); setSelectedUser(null); setEditValues({}); };
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setEditValues(prev => ({ ...prev, [name]: name === 'age' ? Number(value) : value }));
  };
  const handleUpdateSubmit = async () => {
    if (selectedUser) {
      try {
        await DatabaseService.updateUser(editValues as User);
        await loadData();
        closeModal();
      } catch (err) {
        console.error(err);
      }
    }
  };

  // Headers including Actions
    // Render header
  const renderHeader = () => (
    <tr>
      {dataType === 'users' && (
    
        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
          Actions
        </th>
      )}
      {columns.map(col => (
        <th key={col.key}
          className={clsx(
            'px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider',
            col.sortable && 'cursor-pointer hover:bg-gray-100'
          )}
          onClick={() => col.sortable && handleSort(col.key)}
        >
          <div className="flex items-center gap-1">
            {col.label}{col.sortable && getSortIcon(col.key)}
          </div>
        </th>
      ))}
    </tr>
  );

  // Rows
  const renderRow = (item: User | AssessmentResult) => {
    if (dataType === 'users') {
      const u = item as User;
      return (
        <tr key={u.id} className="hover:bg-gray-50">
          
          <td className="px-6 py-4 whitespace-nowrap text-sm">
            {((currentUser?.role === 'admin') || (currentUser?.role === 'consellor')) && (
            <button onClick={() => openModal(u)} className="px-2 py-1 bg-blue-500 text-white rounded">Update</button>
           )}
           <button
            onClick={() => showUserResult(u.id)}
            className="px-2 py-1 bg-green-500 text-white rounded"
          >
            Result
          </button>
          </td>
          
          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">{u.id}</td>
          <td className="px-6 py-4 whitespace-nowrap text-sm">{u.name}</td>
          <td className="px-6 py-4 whitespace-nowrap text-sm">{u.email}</td>
          <td className="px-6 py-4 whitespace-nowrap text-sm">{u.age ?? 'N/A'}</td>
          <td className="px-6 py-4 whitespace-nowrap text-sm">{u.education ?? 'N/A'}</td>
          <td className="px-6 py-4 whitespace-nowrap text-sm">{u.institute ?? 'N/A'}</td>
          <td className="px-6 py-4 whitespace-nowrap text-sm">{formatDate(u.created_at)}</td>
        </tr>
      );
    }
    const a = item as AssessmentResult;
    return (
      <tr key={a.id} className="hover:bg-gray-50">
        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">{a.id}</td>
        <td className="px-6 py-4 whitespace-nowrap text-sm">{a.user_id}</td>
        <td className="px-6 py-4 whitespace-nowrap text-sm">
          <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs">{a.holland_code}</span>
        </td>
        <td className="px-6 py-4 text-sm truncate max-w-xs" title={formatRIASECScores(a.riasec_scores)}>
          {formatRIASECScores(a.riasec_scores)}
        </td>
        <td className="px-6 py-4 whitespace-nowrap text-sm">{formatDate(a.created_at)}</td>
      </tr>
    );
  };

  if (loading) return <LoadingSpinner message="Loading data..." />;

  return (
    <div className="p-6">
      {/* Data Type Toggle */}
      <div className="mb-6">
        <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg">
          <button
            onClick={() => setDataType('users')}
            className={clsx(
              'flex items-center space-x-2 px-4 py-2 rounded-md text-sm font-medium transition-colors',
              dataType === 'users'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            )}
          >
            <Users className="h-4 w-4" />
            <span>Users</span>
          </button>
          <button
            onClick={() => setDataType('assessments')}
            className={clsx(
              'flex items-center space-x-2 px-4 py-2 rounded-md text-sm font-medium transition-colors',
              dataType === 'assessments'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            )}
          >
            <FileText className="h-4 w-4" />
            <span>Assessments</span>
          </button>
        </div>
      </div>

      {/* Search and Filter Controls */}
      <div className="mb-6 space-y-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder={`Search ${dataType}...`}
                value={searchQuery}
                onChange={(e) => handleSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>
          </div>
          
          <div className="flex gap-2">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
            >
              <Filter className="h-4 w-4" />
              Filters
            </button>
            
            <button
              onClick={clearAllFilters}
              className="px-4 py-2 text-gray-600 hover:text-gray-800"
            >
              Clear All
            </button>
          </div>
        </div>

        {/* Active Filters */}
        {filters.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {filters.map(filter => (
              <span
                key={filter.key}
                className="inline-flex items-center gap-2 px-3 py-1 bg-primary-100 text-primary-800 rounded-full text-sm"
              >
                {columns.find((col: TableColumn) => col.key === filter.key)?.label}: {filter.value}
                <button
                  onClick={() => removeFilter(filter.key)}
                  className="ml-1 hover:text-primary-600"
                >
                  ×
                </button>
              </span>
            ))}
          </div>
        )}

        {/* Filter Panel */}
        {showFilters && (
          <div className="bg-gray-50 p-4 rounded-lg">
            <h3 className="text-sm font-medium text-gray-700 mb-3">Add Filters</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {columns.filter((col: TableColumn) => col.filterable).map((column: TableColumn) => (
                <div key={column.key}>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    {column.label}
                  </label>
                  <input
                    type="text"
                    placeholder={`Filter by ${column.label.toLowerCase()}...`}
                    onChange={(e) => addFilter(column.key, e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
      {/* Summary */}
      <div className="mb-2 text-sm">Showing {dataType === 'users' ? filteredUsers.length : filteredAssessments.length} of {dataType === 'users' ? users.length : assessments.length} {dataType}</div>
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">{renderHeader()}</thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {(dataType === 'users' ? filteredUsers : filteredAssessments).map(renderRow)}
          </tbody>
        </table>
      </div>
{isModalOpen1 && selectedScores && (
  <div
    className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50 overflow-auto"
    onClick={() => setIsModalOpen1(false)} // Close modal when clicking outside
    style={{ padding: '1rem',}} // Add padding so modal doesn't stick to screen edges when scrolling
  >
    <div
      className="bg-white rounded shadow-lg max-w-xl w-[80%] max-w-4xl max-h-[90vh] overflow-y-auto"
      onClick={(e) => e.stopPropagation()} // Prevent modal close on clicking inside
      style={{ boxSizing: 'border-box'}}
    >
      <button
        onClick={() => setIsModalOpen1(false)}
        className="absolute top-4 right-4 mb-4 px-3 py-1 bg-red-500 text-white rounded z-50"
      >
        Close
      </button>
      <ResultsReport riasecScores={selectedScores} />
    </div>
  </div>
)}
      {/* Modal */}
      {isModalOpen && selectedUser && currentUser?.role === 'admin' && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-white p-6 rounded-lg w-96">
            <h2 className="text-lg font-medium mb-4">Update User</h2>
            <form className="space-y-4" onSubmit={e => { e.preventDefault(); handleUpdateSubmit(); }}>
              {['name','email','age','education','institute','notes'].map(field => (
                <label key={field} className="block">
                  <span className="text-sm capitalize">{field}</span>
                  <input
                    name={field}
                    type={field==='age'?'number':'text'}
                    value={(editValues as any)[field] ?? ''}
                    onChange={handleInputChange}
                    className="mt-1 w-full border rounded p-2"
                  />
                </label>
              ))}
              <div className="flex justify-end gap-2">  
                <button type="button" onClick={closeModal} className="px-4 py-2">Cancel</button>
                <button type="submit" className="px-4 py-2 bg-green-500 text-white rounded">Save</button>
              </div>
            </form>
          </div>
        </div>
      )}
      {isModalOpen && selectedUser && currentUser?.role === 'consellor' && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-white p-6 rounded-lg w-96">
            <h2 className="text-lg font-medium mb-4">Add note or suggestion about this user</h2>
            <form className="space-y-4" onSubmit={e => { e.preventDefault(); handleUpdateSubmit(); }}>
              {['notes'].map(field => (
                <label key={field} className="block">
                  <span className="text-sm capitalize">{field}</span>
                  <textarea
                    name={field}
                    rows={4}
                    value={(editValues as any)[field] ?? ''}
                    onChange={handleInputChange}
                    className="mt-1 w-full border rounded p-2"
                  />
                </label>
              ))}
              <div className="flex justify-end gap-2">  
                <button type="button" onClick={closeModal} className="px-4 py-2">Cancel</button>
                <button type="submit" className="px-4 py-2 bg-green-500 text-white rounded">Save</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default DataTable;
