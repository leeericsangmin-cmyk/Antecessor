export default function CornerBrackets() {
  return (
    <div aria-hidden="true" className="pointer-events-none">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className="absolute top-2.5 left-2.5 w-3.5 h-3.5 text-[#C8A26A]/35"
      >
        <path d="M2 15V4C2 2.9 2.9 2 4 2H15" stroke="currentColor" strokeWidth="1.15" />
      </svg>
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className="absolute top-2.5 right-2.5 w-3.5 h-3.5 text-[#C8A26A]/35"
      >
        <path d="M22 15V4C22 2.9 21.1 2 20 2H9" stroke="currentColor" strokeWidth="1.15" />
      </svg>
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className="absolute bottom-2.5 left-2.5 w-3.5 h-3.5 text-[#C8A26A]/35"
      >
        <path d="M2 9V20C2 21.1 2.9 22 4 22H15" stroke="currentColor" strokeWidth="1.15" />
      </svg>
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className="absolute bottom-2.5 right-2.5 w-3.5 h-3.5 text-[#C8A26A]/35"
      >
        <path d="M22 9V20C22 21.1 21.1 22 20 22H9" stroke="currentColor" strokeWidth="1.15" />
      </svg>
    </div>
  );
}
