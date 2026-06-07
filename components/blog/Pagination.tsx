import Link from 'next/link';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
}

export default function Pagination({ currentPage, totalPages }: PaginationProps) {
  if (totalPages <= 1) return null;

  const getPageLink = (page: number) => {
    return page === 1 ? '/blog' : `/blog/page/${page}`;
  };

  return (
    <div className="flex justify-center items-center space-x-2 mt-12">
      {currentPage > 1 && (
        <Link 
          href={getPageLink(currentPage - 1)}
          className="px-4 py-2 border border-gray-200 rounded-md text-brand-secondary hover:bg-gray-50 transition-colors"
        >
          Previous
        </Link>
      )}

      {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
        <Link
          key={page}
          href={getPageLink(page)}
          className={`px-4 py-2 rounded-md transition-colors ${
            currentPage === page
              ? 'bg-brand-primary text-white pointer-events-none'
              : 'border border-gray-200 text-brand-secondary hover:bg-gray-50'
          }`}
          aria-current={currentPage === page ? 'page' : undefined}
        >
          {page}
        </Link>
      ))}

      {currentPage < totalPages && (
        <Link 
          href={getPageLink(currentPage + 1)}
          className="px-4 py-2 border border-gray-200 rounded-md text-brand-secondary hover:bg-gray-50 transition-colors"
        >
          Next
        </Link>
      )}
    </div>
  );
}
