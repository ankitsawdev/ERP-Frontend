import React from "react";
import {
  XMarkIcon,
  PencilIcon,
  BookOpenIcon,
  UserIcon,
  IdentificationIcon,
  BuildingOfficeIcon,
  CalendarIcon,
  DocumentTextIcon,
  MapPinIcon,
  DocumentDuplicateIcon,
  CheckCircleIcon 
} from "@heroicons/react/24/outline";

const BookDetails = ({ book, onClose, onEdit }) => {
  if (!book) return null;

  const DetailItem = ({ icon: Icon, label, value }) => (
    <div className="bg-gray-800/30 rounded-xl p-4 border border-gray-700/50 hover:border-gray-600 transition-all">
      <div className="flex items-center gap-2 mb-2">
        <Icon className="w-4 h-4 text-purple-400" />
        <label className="text-xs font-semibold uppercase tracking-wider text-gray-400">
          {label}
        </label>
      </div>
      <p className="text-gray-200 font-medium break-all">{value || "—"}</p>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-br from-purple-500/10 to-blue-500/10 rounded-xl p-5 border border-purple-500/20">
        <div className="flex items-start gap-4">
          <div className="flex-shrink-0">
            <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center">
              <BookOpenIcon className="w-8 h-8 text-white" />
            </div>
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="text-xl font-bold text-white">{book.title}</h3>
            <p className="text-sm text-gray-400 mt-1">by {book.author}</p>
          </div>
          <button
            onClick={onClose}
            className="flex-shrink-0 p-2 rounded-lg hover:bg-white/10 transition-colors"
          >
            <XMarkIcon className="w-5 h-5 text-gray-400" />
          </button>
        </div>
      </div>

      {/* Details Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <DetailItem icon={BookOpenIcon} label="Title" value={book.title} />
        <DetailItem icon={UserIcon} label="Author" value={book.author} />
        <DetailItem icon={IdentificationIcon} label="ISBN" value={book.isbn} />
        <DetailItem
          icon={BuildingOfficeIcon}
          label="Publisher"
          value={book.publisher}
        />
        <DetailItem icon={CalendarIcon} label="Year" value={book.year} />
        <DetailItem
          icon={MapPinIcon}
          label="Shelf Location"
          value={book.shelfLocation}
        />
        <DetailItem
          icon={DocumentDuplicateIcon}
          label="Total Copies"
          value={book.quantity}
        />
        <DetailItem
          icon={CheckCircleIcon}
          label="Available Copies"
          value={book.available}
        />
        <DetailItem
          icon={CalendarIcon}
          label="Created At"
          value={new Date(book.createdAt).toLocaleString()}
        />
      </div>

      {/* Action Buttons */}
      <div className="flex justify-end gap-3 pt-4 border-t border-gray-700">
        <button
          onClick={onClose}
          className="px-4 py-2 rounded-lg bg-gray-700 text-gray-300 hover:bg-gray-600 transition-colors"
        >
          Close
        </button>
        <button
          onClick={onEdit}
          className="px-4 py-2 rounded-lg bg-gradient-to-r from-purple-500 to-blue-500 text-white hover:from-purple-600 hover:to-blue-600 transition-all flex items-center gap-2"
        >
          <PencilIcon className="w-4 h-4" />
          Edit Book
        </button>
      </div>
    </div>
  );
};

export default BookDetails;
