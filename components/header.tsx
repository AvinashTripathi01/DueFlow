export function Brand() {
  return (
    <a className="brand" href="/" aria-label="DueFlow home">
      <span className="brand-icon" aria-hidden="true">
        <i />
        <i />
        <i />
      </span>
      DueFlow
    </a>
  );
}
export function Header({ children }: { children?: React.ReactNode }) {
  return (
    <header className="top">
      <div className="wrap top-inner">
        <Brand />
        {children ?? (
          <nav aria-label="Main navigation">
            <a className="wide-link" href="#how">
              How it works
            </a>
            <a className="wide-link" href="#pricing">
              Pricing
            </a>
            <a href="/sign-in">Sign in</a>
            <a className="nav-cta" href="/sign-up">
              Sign up <span aria-hidden="true">↗</span>
            </a>
          </nav>
        )}
      </div>
    </header>
  );
}
