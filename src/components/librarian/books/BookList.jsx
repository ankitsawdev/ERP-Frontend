// import React, { useState } from 'react';

// const BookList = ({ books, onView, onEdit, onDelete, onIssue, filters, onFilterChange, onClearFilters }) => {
//   const [localFilters, setLocalFilters] = useState(filters);

//   const handleFilterChange = (e) => {
//     const { name, value } = e.target;
//     setLocalFilters({ ...localFilters, [name]: value });
//   };

//   const applyFilters = () => {
//     onFilterChange(localFilters);
//   };

//   const resetFilters = () => {
//     const emptyFilters = { search: '', available: '' };
//     setLocalFilters(emptyFilters);
//     onClearFilters();
//   };

//   return (
//     <div className="bg-white rounded-lg shadow-md overflow-hidden">
//       <div className="p-4 border-b border-gray-200 bg-gray-50">
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-1">Search</label>
//             <input
//               type="text"
//               name="search"
//               value={localFilters.search}
//               onChange={handleFilterChange}
//               placeholder="Title, Author, ISBN"
//               className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//             />
//           </div>
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-1">Availability</label>
//             <select
//               name="available"
//               value={localFilters.available}
//               onChange={handleFilterChange}
//               className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//             >
//               <option value="">All</option>
//               <option value="true">Available Only</option>
//             </select>
//           </div>
//           <div className="flex items-end space-x-2">
//             <button
//               onClick={applyFilters}
//               className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
//             >
//               Apply
//             </button>
//             <button
//               onClick={resetFilters}
//               className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
//             >
//               Reset
//             </button>
//           </div>
//         </div>
//       </div>

//       <div className="overflow-x-auto">
//         <table className="min-w-full divide-y divide-gray-200">
//           <thead className="bg-gray-50">
//             <tr>
//               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Title</th>
//               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Author</th>
//               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ISBN</th>
//               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Quantity/Available</th>
//               <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
//              </tr>
//           </thead>
//           <tbody className="bg-white divide-y divide-gray-200">
//             {books.length === 0 ? (
//               <tr>
//                 <td colSpan="5" className="px-6 py-4 text-center text-gray-500">No books found.</td>
//               </tr>
//             ) : (
//               books.map((book) => (
//                 <tr key={book.id} className="hover:bg-gray-50">
//                   <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{book.title}</td>
//                   <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{book.author}</td>
//                   <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{book.isbn}</td>
//                   <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
//                     {book.quantity} / {book.available}
//                   </td>
//                   <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
//                     <button
//                       onClick={() => onView(book)}
//                       className="text-blue-600 hover:text-blue-900 mr-3"
//                     >
//                       View
//                     </button>
//                     <button
//                       onClick={() => onEdit(book)}
//                       className="text-green-600 hover:text-green-900 mr-3"
//                     >
//                       Edit
//                     </button>
//                     <button
//                       onClick={() => onIssue(book)}
//                       disabled={book.available <= 0}
//                       className={`mr-3 ${book.available > 0 ? 'text-purple-600 hover:text-purple-900' : 'text-gray-400 cursor-not-allowed'}`}
//                     >
//                       Issue
//                     </button>
//                     <button
//                       onClick={() => onDelete(book)}
//                       className="text-red-600 hover:text-red-900"
//                     >
//                       Delete
//                     </button>
//                   </td>
//                 </tr>
//               ))
//             )}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default BookList;



import React, { useState } from 'react';
import {
  MagnifyingGlassIcon,
  XMarkIcon,
  EyeIcon,
  PencilIcon,
  TrashIcon,
  ArrowPathIcon,
  BookOpenIcon,
  DocumentDuplicateIcon,
  CheckCircleIcon
} from '@heroicons/react/24/outline';

const BookList = ({ books, onView, onEdit, onDelete, onIssue, filters, onFilterChange, onClearFilters }) => {
  const [localFilters, setLocalFilters] = useState(filters);

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setLocalFilters({ ...localFilters, [name]: value });
  };

  const applyFilters = () => {
    onFilterChange(localFilters);
  };

  const resetFilters = () => {
    const emptyFilters = { search: '', available: '' };
    setLocalFilters(emptyFilters);
    onClearFilters();
  };

  const getAvailabilityBadge = (available, quantity) => {
    if (available === 0) {
      return { text: 'Out of Stock', color: 'text-red-400', bg: 'bg-red-500/20', border: 'border-red-500/30' };
    }
    if (available < quantity / 2) {
      return { text: 'Low Stock', color: 'text-yellow-400', bg: 'bg-yellow-500/20', border: 'border-yellow-500/30' };
    }
    return { text: 'Available', color: 'text-green-400', bg: 'bg-green-500/20', border: 'border-green-500/30' };
  };

  return (
    <>
      <style>{`
        .books-table-container {
          background: rgba(255,255,255,0.02);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 20px;
          overflow: hidden;
        }
        
        .filter-bar {
          padding: 20px;
          border-bottom: 1px solid rgba(255,255,255,0.08);
          background: rgba(255,255,255,0.02);
        }
        
        .filter-input {
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 12px;
          padding: 10px 12px 10px 36px;
          color: white;
          font-size: 14px;
          width: 100%;
          transition: all 0.2s ease;
        }
        
        .filter-input:focus {
          outline: none;
          border-color: #7C3AED;
          background: rgba(255,255,255,0.08);
        }
        
        .filter-select {
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 12px;
          padding: 10px 12px;
          color: white;
          font-size: 14px;
          width: 100%;
          cursor: pointer;
        }
        
        .filter-select:focus {
          outline: none;
          border-color: #7C3AED;
        }
        
        .btn-filter {
          padding: 10px 20px;
          background: linear-gradient(135deg, #7C3AED 0%, #2563EB 100%);
          border: none;
          border-radius: 12px;
          color: white;
          font-weight: 600;
          transition: all 0.2s ease;
          cursor: pointer;
        }
        
        .btn-filter:hover {
          transform: translateY(-1px);
          box-shadow: 0 4px 12px rgba(124, 58, 237, 0.3);
        }
        
        .btn-reset {
          padding: 10px 20px;
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 12px;
          color: rgba(255,255,255,0.7);
          font-weight: 500;
          transition: all 0.2s ease;
          cursor: pointer;
        }
        
        .btn-reset:hover {
          background: rgba(255,255,255,0.1);
          color: white;
        }
        
        .books-table {
          width: 100%;
          border-collapse: collapse;
        }
        
        .books-table th {
          text-align: left;
          padding: 16px 20px;
          font-size: 11px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: rgba(255,255,255,0.5);
          border-bottom: 1px solid rgba(255,255,255,0.08);
          background: rgba(255,255,255,0.02);
        }
        
        .books-table td {
          padding: 16px 20px;
          font-size: 14px;
          color: rgba(255,255,255,0.8);
          border-bottom: 1px solid rgba(255,255,255,0.05);
        }
        
        .books-table tr {
          transition: background 0.2s ease;
        }
        
        .books-table tr:hover {
          background: rgba(255,255,255,0.03);
        }
        
        .availability-badge {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 4px 10px;
          border-radius: 20px;
          font-size: 11px;
          font-weight: 600;
          border: 1px solid;
        }
        
        .action-btn {
          padding: 6px;
          background: transparent;
          border: none;
          cursor: pointer;
          border-radius: 8px;
          transition: all 0.2s ease;
          margin: 0 4px;
        }
        
        .action-btn:hover {
          background: rgba(255,255,255,0.1);
          transform: scale(1.05);
        }
        
        .action-btn.disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }
        
        .empty-state {
          text-align: center;
          padding: 60px 20px;
          color: rgba(255,255,255,0.4);
        }
      `}</style>

      <div className="books-table-container">
        <div className="filter-bar">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="relative">
              <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-500" />
              <input
                type="text"
                name="search"
                value={localFilters.search}
                onChange={handleFilterChange}
                placeholder="Search by title, author, ISBN..."
                className="filter-input"
              />
            </div>
            <div>
              <select
                name="available"
                value={localFilters.available}
                onChange={handleFilterChange}
                className="filter-select"
              >
                <option value="">All Books</option>
                <option value="true">Available Only</option>
              </select>
            </div>
            <div className="flex gap-2">
              <button onClick={applyFilters} className="btn-filter flex-1">
                Apply Filters
              </button>
              <button onClick={resetFilters} className="btn-reset">
                <XMarkIcon className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="books-table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Author</th>
                <th>ISBN</th>
                <th>Quantity/Available</th>
                <th>Status</th>
                <th className="text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {books.length === 0 ? (
                <tr>
                  <td colSpan="6" className="empty-state">
                    <BookOpenIcon className="w-12 h-12 mx-auto mb-3 opacity-50" />
                    <p>No books found</p>
                  </td>
                </tr>
              ) : (
                books.map((book) => {
                  const availability = getAvailabilityBadge(book.available, book.quantity);
                  return (
                    <tr key={book.id}>
                      <td className="font-medium text-white">{book.title}</td>
                      <td className="text-gray-300">{book.author}</td>
                      <td className="text-gray-300 font-mono text-sm">{book.isbn}</td>
                      <td className="text-gray-300">
                        <div className="flex items-center gap-2">
                          <DocumentDuplicateIcon className="w-4 h-4 text-gray-500" />
                          {book.quantity} / {book.available}
                        </div>
                      </td>
                      <td>
                        <span className={`availability-badge ${availability.bg} ${availability.color} ${availability.border}`}>
                          <CheckCircleIcon className="w-3 h-3" />
                          {availability.text}
                        </span>
                      </td>
                      <td className="text-right">
                        <button
                          onClick={() => onView(book)}
                          className="action-btn text-blue-400 hover:text-blue-300"
                          title="View"
                        >
                          <EyeIcon className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => onEdit(book)}
                          className="action-btn text-green-400 hover:text-green-300"
                          title="Edit"
                        >
                          <PencilIcon className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => onIssue(book)}
                          disabled={book.available <= 0}
                          className={`action-btn ${book.available > 0 ? 'text-purple-400 hover:text-purple-300' : 'disabled'}`}
                          title={book.available > 0 ? 'Issue Book' : 'No copies available'}
                        >
                          <ArrowPathIcon className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => onDelete(book)}
                          className="action-btn text-red-400 hover:text-red-300"
                          title="Delete"
                        >
                          <TrashIcon className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};

export default BookList;