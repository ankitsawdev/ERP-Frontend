// import React, { useState, useEffect } from 'react';

// import { librarianService } from '../../../services/librarianService';
// import BookList from './BookList';
// import BookForm from './BookForm';
// import BookDetails from './BookDetails';
// import IssueBookModal from '../transactions/IssueBookModal';
// import ReturnBookModal from '../transactions/ReturnBookModal';
// import TransactionList from '../transactions/TransactionList';
// import Modal from '../../it-admin/common/Modal';
// import ConfirmDialog from '../../it-admin/common/ConfirmDialog';
// import LoadingSpinner from '../../it-admin/common/LoadingSpinner';

// const BookManagement = () => {
//   const [books, setBooks] = useState([]);
//   const [issuedTransactions, setIssuedTransactions] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [selectedBook, setSelectedBook] = useState(null);
//   const [selectedTransaction, setSelectedTransaction] = useState(null);
//   const [showForm, setShowForm] = useState(false);
//   const [showDetails, setShowDetails] = useState(false);
//   const [showIssueModal, setShowIssueModal] = useState(false);
//   const [showReturnModal, setShowReturnModal] = useState(false);
//   const [showConfirm, setShowConfirm] = useState(false);
//   const [bookToDelete, setBookToDelete] = useState(null);
//   const [formMode, setFormMode] = useState('create');
//   const [filters, setFilters] = useState({ search: '', available: '' });

//   useEffect(() => {
//     fetchData();
//   }, [filters]);

//   const fetchData = async () => {
//     setLoading(true);
//     try {
//       const [booksData, issuedData] = await Promise.all([
//         librarianService.getAllBooks(filters),
//         librarianService.getIssuedBooks()
//       ]);
//       setBooks(booksData);
//       setIssuedTransactions(issuedData);
//     } catch (error) {
//       console.error('Error fetching data:', error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleCreate = () => {
//     setFormMode('create');
//     setSelectedBook(null);
//     setShowForm(true);
//   };

//   const handleEdit = (book) => {
//     setFormMode('edit');
//     setSelectedBook(book);
//     setShowForm(true);
//   };

//   const handleView = (book) => {
//     setSelectedBook(book);
//     setShowDetails(true);
//   };

//   const handleIssue = (book) => {
//     setSelectedBook(book);
//     setShowIssueModal(true);
//   };

//   const handleReturn = (transaction) => {
//     setSelectedTransaction(transaction);
//     setShowReturnModal(true);
//   };

//   const handleDelete = (book) => {
//     setBookToDelete(book);
//     setShowConfirm(true);
//   };

//   const confirmDelete = async () => {
//     if (bookToDelete) {
//       try {
//         await librarianService.deleteBook(bookToDelete.id);
//         await fetchData();
//         setShowConfirm(false);
//         setBookToDelete(null);
//       } catch (error) {
//         console.error('Error deleting book:', error);
//       }
//     }
//   };

//   const handleFormSubmit = async (formData) => {
//     try {
//       if (formMode === 'create') {
//         await librarianService.createBook(formData);
//       } else {
//         await librarianService.updateBook(selectedBook.id, formData);
//       }
//       await fetchData();
//       setShowForm(false);
//     } catch (error) {
//       console.error('Error saving book:', error);
//     }
//   };

//   const handleFilterChange = (newFilters) => {
//     setFilters(newFilters);
//   };

//   const handleClearFilters = () => {
//     setFilters({ search: '', available: '' });
//   };

//   const handleTransactionSuccess = () => {
//     fetchData();
//   };

//   if (loading) return <LoadingSpinner />;

//   return (
//     <div className="space-y-8">
//       <div className="flex justify-between items-center">
//         <h2 className="text-2xl font-bold text-gray-800">Book Management</h2>
//         <button
//           onClick={handleCreate}
//           className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
//         >
//           + Add New Book
//         </button>
//       </div>

//       <BookList
//         books={books}
//         onView={handleView}
//         onEdit={handleEdit}
//         onDelete={handleDelete}
//         onIssue={handleIssue}
//         filters={filters}
//         onFilterChange={handleFilterChange}
//         onClearFilters={handleClearFilters}
//       />

//       <TransactionList
//         transactions={issuedTransactions}
//         onReturn={handleReturn}
//       />

//       <Modal
//         isOpen={showForm}
//         onClose={() => setShowForm(false)}
//         title={formMode === 'create' ? 'Add New Book' : 'Edit Book'}
//         size="lg"
//       >
//         <BookForm
//           initialData={selectedBook}
//           onSubmit={handleFormSubmit}
//           onCancel={() => setShowForm(false)}
//         />
//       </Modal>

//       <Modal
//         isOpen={showDetails}
//         onClose={() => setShowDetails(false)}
//         title="Book Details"
//         size="lg"
//       >
//         <BookDetails
//           book={selectedBook}
//           onClose={() => setShowDetails(false)}
//           onEdit={() => {
//             setShowDetails(false);
//             handleEdit(selectedBook);
//           }}
//         />
//       </Modal>

//       <IssueBookModal
//         isOpen={showIssueModal}
//         onClose={() => setShowIssueModal(false)}
//         book={selectedBook}
//         onSuccess={handleTransactionSuccess}
//       />

//       <ReturnBookModal
//         isOpen={showReturnModal}
//         onClose={() => setShowReturnModal(false)}
//         transaction={selectedTransaction}
//         onSuccess={handleTransactionSuccess}
//       />

//       <ConfirmDialog
//         isOpen={showConfirm}
//         onClose={() => setShowConfirm(false)}
//         onConfirm={confirmDelete}
//         title="Delete Book"
//         message={`Are you sure you want to delete "${bookToDelete?.title}"? This action cannot be undone.`}
//       />
//     </div>
//   );
// };

// export default BookManagement;



import React, { useState, useEffect } from 'react';
import { librarianService } from '../../../services/librarianService';
import BookList from './BookList';
import BookForm from './BookForm';
import BookDetails from './BookDetails';
import IssueBookModal from '../transactions/IssueBookModal';
import ReturnBookModal from '../transactions/ReturnBookModal';
import TransactionList from '../transactions/TransactionList';
import Modal from '../../it-admin/common/Modal';
import ConfirmDialog from '../../it-admin/common/ConfirmDialog';
import LoadingSpinner from '../../it-admin/common/LoadingSpinner';
import { PlusIcon, BookOpenIcon } from '@heroicons/react/24/outline';

const BookManagement = () => {
  const [books, setBooks] = useState([]);
  const [issuedTransactions, setIssuedTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedBook, setSelectedBook] = useState(null);
  const [selectedTransaction, setSelectedTransaction] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [showIssueModal, setShowIssueModal] = useState(false);
  const [showReturnModal, setShowReturnModal] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [bookToDelete, setBookToDelete] = useState(null);
  const [formMode, setFormMode] = useState('create');
  const [filters, setFilters] = useState({ search: '', available: '' });
  const [error, setError] = useState('');

  useEffect(() => {
    fetchData();
  }, [filters]);

  const fetchData = async () => {
    setLoading(true);
    setError('');
    try {
      const [booksData, issuedData] = await Promise.all([
        librarianService.getAllBooks(filters),
        librarianService.getIssuedBooks()
      ]);
      setBooks(booksData);
      setIssuedTransactions(issuedData);
    } catch (error) {
      console.error('Error fetching data:', error);
      setError('Failed to load data. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = () => {
    setFormMode('create');
    setSelectedBook(null);
    setShowForm(true);
  };

  const handleEdit = (book) => {
    setFormMode('edit');
    setSelectedBook(book);
    setShowForm(true);
  };

  const handleView = (book) => {
    setSelectedBook(book);
    setShowDetails(true);
  };

  const handleIssue = (book) => {
    setSelectedBook(book);
    setShowIssueModal(true);
  };

  const handleReturn = (transaction) => {
    setSelectedTransaction(transaction);
    setShowReturnModal(true);
  };

  const handleDelete = (book) => {
    setBookToDelete(book);
    setShowConfirm(true);
  };

  const confirmDelete = async () => {
    if (bookToDelete) {
      try {
        await librarianService.deleteBook(bookToDelete.id);
        await fetchData();
        setShowConfirm(false);
        setBookToDelete(null);
      } catch (error) {
        console.error('Error deleting book:', error);
        setError('Failed to delete book. Please try again.');
      }
    }
  };

  const handleFormSubmit = async (formData) => {
    try {
      if (formMode === 'create') {
        await librarianService.createBook(formData);
      } else {
        await librarianService.updateBook(selectedBook.id, formData);
      }
      await fetchData();
      setShowForm(false);
      setError('');
    } catch (error) {
      console.error('Error saving book:', error);
      setError('Failed to save book. Please try again.');
    }
  };

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
  };

  const handleClearFilters = () => {
    setFilters({ search: '', available: '' });
  };

  const handleTransactionSuccess = () => {
    fetchData();
  };

  if (loading) return <LoadingSpinner />;

  return (
    <>
      <style>{`
        .management-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 24px;
          flex-wrap: wrap;
          gap: 16px;
        }
        
        .management-title h2 {
          font-family: 'Syne', sans-serif;
          font-size: 24px;
          font-weight: 700;
          background: linear-gradient(135deg, #fff 0%, rgba(255,255,255,0.7) 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          margin-bottom: 4px;
          display: flex;
          align-items: center;
          gap: 8px;
        }
        
        .management-title p {
          font-size: 13px;
          color: rgba(255,255,255,0.4);
        }
        
        .add-btn {
          padding: 10px 20px;
          background: linear-gradient(135deg, #7C3AED 0%, #2563EB 100%);
          border: none;
          border-radius: 12px;
          color: white;
          font-weight: 600;
          display: flex;
          align-items: center;
          gap: 8px;
          transition: all 0.2s ease;
          cursor: pointer;
        }
        
        .add-btn:hover {
          transform: translateY(-1px);
          box-shadow: 0 4px 12px rgba(124, 58, 237, 0.3);
        }
        
        .error-message {
          background: rgba(239, 68, 68, 0.1);
          border: 1px solid rgba(239, 68, 68, 0.3);
          border-radius: 12px;
          padding: 12px 16px;
          margin-bottom: 24px;
          color: #FCA5A5;
          font-size: 13px;
        }
        
        .section-title {
          font-family: 'Syne', sans-serif;
          font-size: 20px;
          font-weight: 700;
          background: linear-gradient(135deg, #fff 0%, rgba(255,255,255,0.7) 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          margin-bottom: 16px;
        }
      `}</style>

      <div className="space-y-8">
        {error && (
          <div className="error-message">
            {error}
          </div>
        )}

        <div className="management-header">
          <div className="management-title">
            <h2>
              <BookOpenIcon className="w-6 h-6 text-purple-400" />
              Book Management
            </h2>
            <p>Manage library books, track availability, and handle issues/returns</p>
          </div>
          <button onClick={handleCreate} className="add-btn">
            <PlusIcon className="w-4 h-4" />
            Add New Book
          </button>
        </div>

        <BookList
          books={books}
          onView={handleView}
          onEdit={handleEdit}
          onDelete={handleDelete}
          onIssue={handleIssue}
          filters={filters}
          onFilterChange={handleFilterChange}
          onClearFilters={handleClearFilters}
        />

        <div>
          <h3 className="section-title">Currently Issued Books</h3>
          <TransactionList
            transactions={issuedTransactions}
            onReturn={handleReturn}
          />
        </div>

        <Modal
          isOpen={showForm}
          onClose={() => setShowForm(false)}
          title={formMode === 'create' ? 'Add New Book' : 'Edit Book'}
          size="lg"
        >
          <BookForm
            initialData={selectedBook}
            onSubmit={handleFormSubmit}
            onCancel={() => setShowForm(false)}
          />
        </Modal>

        <Modal
          isOpen={showDetails}
          onClose={() => setShowDetails(false)}
          title="Book Details"
          size="lg"
        >
          <BookDetails
            book={selectedBook}
            onClose={() => setShowDetails(false)}
            onEdit={() => {
              setShowDetails(false);
              handleEdit(selectedBook);
            }}
          />
        </Modal>

        <IssueBookModal
          isOpen={showIssueModal}
          onClose={() => setShowIssueModal(false)}
          book={selectedBook}
          onSuccess={handleTransactionSuccess}
        />

        <ReturnBookModal
          isOpen={showReturnModal}
          onClose={() => setShowReturnModal(false)}
          transaction={selectedTransaction}
          onSuccess={handleTransactionSuccess}
        />

        <ConfirmDialog
          isOpen={showConfirm}
          onClose={() => setShowConfirm(false)}
          onConfirm={confirmDelete}
          title="Delete Book"
          message={`Are you sure you want to delete "${bookToDelete?.title}"? This action cannot be undone and will remove all associated records.`}
        />
      </div>
    </>
  );
};

export default BookManagement;