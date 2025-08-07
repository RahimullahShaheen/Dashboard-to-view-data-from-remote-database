import React, { useState, useEffect } from 'react';
import { Search, Filter, ArrowUpDown, ArrowUp, ArrowDown, Users, FileText } from 'lucide-react';
import { User, AssessmentResult, UserWithAssessment, SortConfig, FilterConfig, TableColumn } from '../types';
import { DatabaseService } from '../services/database';
import LoadingSpinner from './LoadingSpinner';
import clsx from 'clsx';

type DataType = 'users' | 'assessments';

const DataTable: React.FC = () => {
  const [dataType, setDataType] = useState<DataType>('users');
  const [users, setUsers] = useState<User[]>([]);
  const [assessments, setAssessments] = useState<AssessmentResult[]>([]);
  const [filteredUsers, setFilteredUsers] = useState<User[]>([]);
  const [filteredAssessments, setFilteredAssessments] = useState<AssessmentResult[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortConfig, setSortConfig] = useState<SortConfig>({ key: null, direction: 'asc' });
  const [filters, setFilters] = useState<FilterConfig[]>([]);
  const [showFilters, setShowFilters] = useState(false);

  // Table columns configuration for users
  const userColumns: TableColumn[] = [
    { key: 'id' as keyof User, label: 'ID', sortable: true },
    { key: 'name' as keyof User, label: 'Name', filterable: true },
    { key: 'email' as keyof User, label: 'Email', filterable: true },
    { key: 'age' as keyof User, label: 'Age', sortable: true },
    { key: 'education' as keyof User, label: 'Education', filterable: true },
    { key : 'institute'as keyof User, label: 'Institute', filterable: true },
    { key: 'created_at' as keyof User, label: 'Created At', sortable: true }
  ];

  // Table columns configuration for assessments
  const assessmentColumns: TableColumn[] = [
    { key: 'id' as keyof AssessmentResult, label: 'ID', sortable: true },
    { key: 'user_id' as keyof AssessmentResult, label: 'User ID', sortable: true },
    { key: 'holland_code' as keyof AssessmentResult, label: 'Holland Code', sortable: true, filterable: true },
    { key: 'riasec_scores' as keyof AssessmentResult, label: 'RIASEC Scores', sortable: false },
    { key: 'created_at' as keyof AssessmentResult, label: 'Created At', sortable: true }
  ];

  const columns: TableColumn[] = dataType === 'users' ? userColumns : assessmentColumns;

  // Load data on component mount and when data type changes
  useEffect(() => {
    loadData();
  }, [dataType]);

  // Apply search and filters when data or filters change
  useEffect(() => {
    applyFiltersAndSearch();
  }, [users, assessments, searchQuery, filters, dataType]);

  const loadData = async () => {
    try {
      setLoading(true);
      if (dataType === 'users') {
        const data = await DatabaseService.getUsers();
        setUsers(data);
        setFilteredUsers(data);
      } else {
        const data = await DatabaseService.getAssessmentResults();
        setAssessments(data);
        setFilteredAssessments(data);
      }
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  const applyFiltersAndSearch = () => {
    if (dataType === 'users') {
      let filtered = [...users];

      // Apply search
      if (searchQuery) {
        filtered = filtered.filter(user =>
          user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          user.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
          (user.education && user.education.toLowerCase().includes(searchQuery.toLowerCase()))
        );
      }

      // Apply filters
      filters.forEach(filter => {
        filtered = filtered.filter(user => {
          const value = user[filter.key as keyof User];
          if (typeof value === 'string') {
            return value.toLowerCase().includes(filter.value.toLowerCase());
          }
          return String(value).toLowerCase().includes(filter.value.toLowerCase());
        });
      });

      setFilteredUsers(filtered);
    } else {
      let filtered = [...assessments];

      // Apply search
      if (searchQuery) {
        filtered = filtered.filter(assessment =>
          assessment.holland_code.toLowerCase().includes(searchQuery.toLowerCase()) ||
          assessment.user_id.toString().includes(searchQuery)
        );
      }

      // Apply filters
      filters.forEach(filter => {
        filtered = filtered.filter(assessment => {
          const value = assessment[filter.key as keyof AssessmentResult];
          if (typeof value === 'string') {
            return value.toLowerCase().includes(filter.value.toLowerCase());
          }
          return String(value).toLowerCase().includes(filter.value.toLowerCase());
        });
      });

      setFilteredAssessments(filtered);
    }
  };

  const handleSort = (key: keyof User | keyof AssessmentResult) => {
    const direction = sortConfig.key === key && sortConfig.direction === 'asc' ? 'desc' : 'asc';
    setSortConfig({ key, direction });

    if (dataType === 'users') {
      const sorted = [...filteredUsers].sort((a, b) => {
        const aValue = a[key as keyof User];
        const bValue = b[key as keyof User];

        if (typeof aValue === 'string' && typeof bValue === 'string') {
          return direction === 'asc' 
            ? aValue.localeCompare(bValue)
            : bValue.localeCompare(aValue);
        }

        if (typeof aValue === 'number' && typeof bValue === 'number') {
          return direction === 'asc' ? aValue - bValue : bValue - aValue;
        }

        return 0;
      });

      setFilteredUsers(sorted);
    } else {
      const sorted = [...filteredAssessments].sort((a, b) => {
        const aValue = a[key as keyof AssessmentResult];
        const bValue = b[key as keyof AssessmentResult];

        if (typeof aValue === 'string' && typeof bValue === 'string') {
          return direction === 'asc' 
            ? aValue.localeCompare(bValue)
            : bValue.localeCompare(aValue);
        }

        if (typeof aValue === 'number' && typeof bValue === 'number') {
          return direction === 'asc' ? aValue - bValue : bValue - aValue;
        }

        return 0;
      });

      setFilteredAssessments(sorted);
    }
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
  };

  const addFilter = (key: keyof User | keyof AssessmentResult, value: string) => {
    const newFilter: FilterConfig = { key, value };
    setFilters(prev => [...prev.filter(f => f.key !== key), newFilter]);
  };

  const removeFilter = (key: keyof User | keyof AssessmentResult) => {
    setFilters(prev => prev.filter(f => f.key !== key));
  };

  const clearAllFilters = () => {
    setFilters([]);
    setSearchQuery('');
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const formatRIASECScores = (scores: any) => {
    if (!scores) return 'N/A';
    return Object.entries(scores)
      .map(([key, value]) => `${key}: ${value}`)
      .join(', ');
  };

  const getSortIcon = (key: keyof User | keyof AssessmentResult) => {
    if (sortConfig.key !== key) return <ArrowUpDown className="h-4 w-4" />;
    return sortConfig.direction === 'asc' 
      ? <ArrowUp className="h-4 w-4" />
      : <ArrowDown className="h-4 w-4" />;
  };

  const renderTableRow = (item: User | AssessmentResult) => {
    if (dataType === 'users') {
      const user = item as User;
      return (
        <tr key={user.id} className="hover:bg-gray-50">
          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
            {user.id}
          </td>
          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
            {user.name}
          </td>
          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
            {user.email}
          </td>
          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
            {user.age || 'N/A'}
          </td>
          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
            {user.education || 'N/A'}
          </td>
          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
            {user.institute || 'N/A'}
          </td>
          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
            {formatDate(user.created_at)}
          </td>
        </tr>
      );
    } else {
      const assessment = item as AssessmentResult;
      return (
        <tr key={assessment.id} className="hover:bg-gray-50">
          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
            {assessment.id}
          </td>
          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
            {assessment.user_id}
          </td>
          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
            <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-800">
              {assessment.holland_code}
            </span>
          </td>
          <td className="px-6 py-4 text-sm text-gray-900">
            <div className="max-w-xs truncate" title={formatRIASECScores(assessment.riasec_scores)}>
              {formatRIASECScores(assessment.riasec_scores)}
            </div>
          </td>
          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
            {formatDate(assessment.created_at)}
          </td>
        </tr>
      );
    }
  };

  if (loading) {
    return <LoadingSpinner message="Loading data..." />;
  }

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

      {/* Results Summary */}
      <div className="mb-4 text-sm text-gray-600">
        Showing {dataType === 'users' ? filteredUsers.length : filteredAssessments.length} of {dataType === 'users' ? users.length : assessments.length} {dataType}
      </div>

      {/* Data Table */}
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              {columns.map(column => (
                <th
                  key={column.key}
                  className={clsx(
                    'px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider',
                    column.sortable && 'cursor-pointer hover:bg-gray-100'
                  )}
                  onClick={() => column.sortable && handleSort(column.key)}
                >
                  <div className="flex items-center gap-2">
                    {column.label}
                    {column.sortable && getSortIcon(column.key)}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {dataType === 'users' 
              ? filteredUsers.map(renderTableRow)
              : filteredAssessments.map(renderTableRow)
            }
          </tbody>
        </table>
      </div>

      {/* Empty State */}
      {(dataType === 'users' ? filteredUsers.length : filteredAssessments.length) === 0 && !loading && (
        <div className="text-center py-12">
          <div className="text-gray-400 mb-4">
            <Search className="h-12 w-12 mx-auto" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No {dataType} found</h3>
          <p className="text-gray-600">
            Try adjusting your search or filter criteria
          </p>
        </div>
      )}
    </div>
  );
};

export default DataTable; 