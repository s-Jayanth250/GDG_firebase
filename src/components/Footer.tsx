export default function Footer() {
  return (
    <footer className="bg-card border-t">
      <div className="container mx-auto py-6 px-4 sm:px-6">
        <div className="text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} CertiTrust. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}
