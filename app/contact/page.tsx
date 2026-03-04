export default function ContactPage() {
  return (
    <div className="px-4 py-8 sm:px-6">
      <h1 className="mb-4 text-3xl font-bold text-foreground">Contact</h1>
      <p className="mb-4 text-muted-foreground">
        Get in touch with us for orders, catering, or any questions.
      </p>
      <ul className="list-none space-y-2 text-muted-foreground">
        <li>
          <strong className="text-foreground">Address:</strong> 123 Main Street, Your City, State 12345
        </li>
        <li>
          <strong className="text-foreground">Phone:</strong> (123) 456-7890
        </li>
        <li>
          <strong className="text-foreground">Email:</strong> hello@pizzashop.com
        </li>
      </ul>
    </div>
  );
}






